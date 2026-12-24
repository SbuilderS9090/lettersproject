import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import LeftSidebar from "./components/LeftSidebar";
import SearchBar from "./components/SearchBar";
import CreatePostBox from "./components/CreatePostBox";
import NewsFeed from "./components/NewsFeed";
import RightSidebar from "./components/RightSidebar";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";
import { EyeIcon, EyeOffIcon, PlusIcon, RotateCcwIcon, XIcon } from "./components/Icons";
import { initialPosts, POST_TOPICS, SUGGESTED_KEYWORDS } from "./data/posts";
import {
  fetchRemotePosts,
  mergeUniquePosts,
  publishRemotePost,
} from "./services/feedApi";
import {
  authenticateUser,
  DEMO_USERS,
  registerUser,
  toPublicUser,
} from "./utils/auth";
import {
  filterAndSortPosts,
  getTopAuthors,
  getTopicCounts,
  getTopPosts,
  normalizeVietnamese,
} from "./utils/search";

const STORAGE_KEY = "letters_social_posts_v2";
const USERS_STORAGE_KEY = "letters_social_users_v1";
const SESSION_STORAGE_KEY = "letters_social_session_v1";

function loadInitialPosts() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialPosts;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((post) => ({
        ...post,
        author:
          (post.id === 5 || post.id === 17) &&
          post.author === "Nguyễn Minh Anh"
            ? "Trần Bình Trọng"
            : post.author,
        liked: Boolean(post.liked),
      }));
    }
  } catch {
    // Bỏ qua lỗi đọc localStorage ở môi trường hạn chế
  }
  return initialPosts;
}

function loadUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return DEMO_USERS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const demoById = new Map(DEMO_USERS.map((user) => [user.id, user]));
      return parsed.map((user) => demoById.get(user.id) || user);
    }
  } catch {
    // Bỏ qua lỗi đọc localStorage
  }
  return DEMO_USERS;
}

function loadSessionUser() {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email && parsed.name) {
      const matchedDemo = DEMO_USERS.find((user) => user.id === parsed.id);
      return toPublicUser(matchedDemo || parsed);
    }
  } catch {
    // Bỏ qua lỗi đọc localStorage
  }
  return null;
}

function App() {
  const [posts, setPosts] = useState(loadInitialPosts);
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(loadSessionUser);
  const [authModalMode, setAuthModalMode] = useState(null);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [onlyLiked, setOnlyLiked] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [highlightedPostId, setHighlightedPostId] = useState(null);
  const [reloadVersion, setReloadVersion] = useState(0);
  const [apiState, setApiState] = useState({ loading: false, error: "" });
  const [submitState, setSubmitState] = useState({ pending: false, error: "" });

  useEffect(() => {
    const controller = new AbortController();

    async function syncFeedFromApi() {
      setApiState({ loading: true, error: "" });
      try {
        const incoming = await fetchRemotePosts({ signal: controller.signal });
        if (!controller.signal.aborted) {
          setPosts((prev) => mergeUniquePosts(prev, incoming));
          setApiState({ loading: false, error: "" });
        }
      } catch (err) {
        if (err.name === "AbortError" || controller.signal.aborted) return;
        setApiState({
          loading: false,
          error: err.message || "Không thể kết nối máy chủ API",
        });
      }
    }

    syncFeedFromApi();
    return () => controller.abort();
  }, [reloadVersion]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // Bỏ qua lỗi ghi localStorage
    }
  }, [posts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch {
      // Bỏ qua lỗi ghi localStorage
    }
  }, [users]);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify(currentUser)
        );
      } else {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Bỏ qua lỗi ghi session
    }
  }, [currentUser]);

  useEffect(() => {
    if (!highlightedPostId) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(`post-${highlightedPostId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    const timer = window.setTimeout(() => {
      setHighlightedPostId(null);
    }, 1800);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [highlightedPostId]);

  function handleLogin({ email, password }) {
    const result = authenticateUser(users, email, password);
    if (result.ok) {
      setCurrentUser(result.user);
      setAuthModalMode(null);
    }
    return result;
  }

  function handleRegister(payload) {
    const result = registerUser(users, payload);
    if (result.ok) {
      setUsers(result.users);
      setCurrentUser(result.user);
      setAuthModalMode(null);
    }
    return result;
  }

  function handleLogout() {
    setCurrentUser(null);
  }

  function handleLike(id) {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: Math.max(0, post.likes + (post.liked ? -1 : 1)),
            }
          : post
      )
    );
  }

  function handleSave(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, saved: !post.saved } : post
      )
    );
  }

  async function handleCreatePost({ author, topic, content }) {
    setSubmitState({ pending: true, error: "" });
    try {
      await publishRemotePost({ author, topic, content });
      const nextId =
        posts.reduce((maxId, post) => {
          const isNumeric = typeof post.id === "number" && Number.isFinite(post.id);
          return isNumeric ? Math.max(maxId, post.id) : maxId;
        }, 0) + 1;

      const newPost = {
        id: nextId,
        author,
        authorEmail: currentUser?.email || null,
        topic,
        content,
        time: "Vừa xong",
        likes: 0,
        liked: false,
        saved: false,
        isCustom: true,
        source: "local",
      };

      setPosts((prev) => [newPost, ...prev]);
      setSubmitState({ pending: false, error: "" });
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setOnlyLiked(false);
      setOnlySaved(false);
      setSearchQuery("");
      setSortBy("newest");
      setHighlightedPostId(nextId);
      return { ok: true };
    } catch (err) {
      const message =
        err.message || "Gửi bài viết thất bại. Vui lòng thử lại.";
      setSubmitState({ pending: false, error: message });
      return { ok: false, error: message };
    }
  }

  function handleReloadApi() {
    if (apiState.loading) return;
    setReloadVersion((prev) => prev + 1);
  }

  function handleDeletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedTopic("Tất cả");
    setOnlyLiked(false);
    setOnlySaved(false);
  }

  function handleResetSampleData() {
    setPosts(initialPosts);
    handleResetFilters();
    setShowFeed(true);
    setShowForm(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Bỏ qua lỗi xóa localStorage
    }
  }

  function handleSelectAll() {
    setSelectedTopic("Tất cả");
    setOnlyLiked(false);
    setOnlySaved(false);
    setShowFeed(true);
  }

  function handleSelectTopic(topic) {
    setSelectedTopic(topic);
    setOnlySaved(false);
    setShowFeed(true);
  }

  function handleToggleLiked(nextValue) {
    setOnlyLiked((prev) =>
      typeof nextValue === "boolean" ? nextValue : !prev
    );
    setOnlySaved(false);
    setShowFeed(true);
  }

  function handleToggleSaved() {
    setOnlySaved((prev) => !prev);
    setOnlyLiked(false);
    setSelectedTopic("Tất cả");
    setShowFeed(true);
  }

  function handleSelectMyPosts() {
    if (!currentUser) return;
    setSearchQuery(currentUser.name);
    setSelectedTopic("Tất cả");
    setOnlyLiked(false);
    setOnlySaved(false);
    setShowFeed(true);
  }

  function handleSelectKeyword(keyword) {
    setSearchQuery(keyword);
    setShowFeed(true);
  }

  function handleSelectAuthor(author) {
    setSearchQuery(author);
    setShowFeed(true);
  }

  const likedCount = useMemo(
    () => posts.filter((post) => Boolean(post.liked)).length,
    [posts]
  );

  const savedCount = useMemo(
    () => posts.filter((post) => Boolean(post.saved)).length,
    [posts]
  );

  const totalLikes = useMemo(
    () => posts.reduce((sum, post) => sum + (post.likes || 0), 0),
    [posts]
  );

  const myPostsCount = useMemo(() => {
    if (!currentUser) return 0;
    const normUser = normalizeVietnamese(currentUser.name);
    return posts.filter(
      (post) =>
        (post.authorEmail && post.authorEmail === currentUser.email) ||
        normalizeVietnamese(post.author) === normUser
    ).length;
  }, [posts, currentUser]);

  const apiPostCount = useMemo(
    () => posts.filter((post) => post.source === "api").length,
    [posts]
  );

  const localPostCount = posts.length - apiPostCount;

  const hasLocalChanges = useMemo(
    () =>
      localPostCount !== initialPosts.length ||
      posts.some(
        (post) =>
          post.source !== "api" && (post.liked || post.saved || post.isCustom)
      ),
    [posts, localPostCount]
  );

  const topicCounts = useMemo(
    () => getTopicCounts(posts, POST_TOPICS),
    [posts]
  );

  const topPosts = useMemo(() => getTopPosts(posts, 4), [posts]);

  const topAuthors = useMemo(() => getTopAuthors(posts, 5), [posts]);

  const visiblePosts = useMemo(
    () =>
      filterAndSortPosts(posts, {
        query: searchQuery,
        topic: selectedTopic,
        onlyLiked,
        onlySaved,
        sortBy,
      }),
    [posts, searchQuery, selectedTopic, onlyLiked, onlySaved, sortBy]
  );

  function handleSelectTopPost(post) {
    const isCurrentlyVisible = visiblePosts.some((item) => item.id === post.id);
    if (!isCurrentlyVisible) {
      handleResetFilters();
    }
    setShowFeed(true);
    setHighlightedPostId(post.id);
  }

  const hasActiveFilter =
    Boolean(searchQuery.trim()) ||
    selectedTopic !== "Tất cả" ||
    onlyLiked ||
    onlySaved;

  let activeFilterLabel = "Bảng tin";
  if (onlySaved) activeFilterLabel = "Bài viết đã lưu";
  else if (onlyLiked && selectedTopic !== "Tất cả") {
    activeFilterLabel = `${selectedTopic} · Đã thích`;
  } else if (onlyLiked) activeFilterLabel = "Bài viết đã thích";
  else if (selectedTopic !== "Tất cả") activeFilterLabel = `Chủ đề: ${selectedTopic}`;

  useEffect(() => {
    document.title = `Letters Social Mini — ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header
        totalPosts={posts.length}
        likedCount={likedCount}
        savedCount={savedCount}
        currentUser={currentUser}
        onOpenAuth={setAuthModalMode}
        onLogout={handleLogout}
      />

      <div className="layout-shell">
        <LeftSidebar
          currentUser={currentUser}
          myPostsCount={myPostsCount}
          onOpenAuth={setAuthModalMode}
          onLogout={handleLogout}
          onSelectMyPosts={handleSelectMyPosts}
          topics={POST_TOPICS}
          topicCounts={topicCounts}
          selectedTopic={selectedTopic}
          onlyLiked={onlyLiked}
          onlySaved={onlySaved}
          likedCount={likedCount}
          savedCount={savedCount}
          totalPosts={posts.length}
          totalLikes={totalLikes}
          onSelectAll={handleSelectAll}
          onSelectTopic={handleSelectTopic}
          onToggleLiked={() => handleToggleLiked()}
          onToggleSaved={handleToggleSaved}
          hasLocalChanges={hasLocalChanges}
          onResetSampleData={handleResetSampleData}
        />

        <main className="main-column">
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            topics={POST_TOPICS}
            selectedTopic={selectedTopic}
            onTopicChange={handleSelectTopic}
            onlyLiked={onlyLiked}
            onOnlyLikedChange={handleToggleLiked}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showFeed={showFeed}
            onToggleFeed={() => setShowFeed((prev) => !prev)}
          />

          <div className="composer-card composer-bar">
            <span className="composer-bar-text">
              {currentUser
                ? `Chia sẻ bài viết với tư cách ${currentUser.name}`
                : "Chia sẻ ghi chú, kinh nghiệm hoặc câu hỏi với lớp"}
            </span>
            <button
              type="button"
              className={`toggle-form-btn${showForm ? " is-open" : ""}`}
              aria-expanded={showForm}
              onClick={() => setShowForm((v) => !v)}
            >
              {showForm ? <XIcon size={15} /> : <PlusIcon size={15} />}
              <span>{showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}</span>
            </button>
          </div>

          {showForm && (
            <CreatePostBox
              topics={POST_TOPICS}
              currentUser={currentUser}
              onCreatePost={handleCreatePost}
              onCancel={() => {
                setSubmitState({ pending: false, error: "" });
                setShowForm(false);
              }}
              onOpenAuth={setAuthModalMode}
              submitting={submitState.pending}
              submitError={submitState.error}
            />
          )}

          <div className="api-sync-bar" aria-live="polite">
            <div className="api-sync-meta">
              <span className="api-source-badge">
                Cục bộ: {localPostCount}
              </span>
              <span className="api-source-badge">
                API: {apiPostCount}
              </span>
              {apiState.loading && (
                <span className="api-status-text" role="status">
                  Đang đồng bộ từ API...
                </span>
              )}
              {apiState.error && (
                <span className="api-status-error" role="alert">
                  {apiState.error}. Đang dùng dữ liệu cục bộ.
                </span>
              )}
            </div>

            <button
              type="button"
              className="api-reload-btn"
              disabled={apiState.loading}
              onClick={handleReloadApi}
            >
              <RotateCcwIcon size={13} />
              <span>{apiState.loading ? "Đang tải..." : "Tải lại từ API"}</span>
            </button>
          </div>

          {showFeed ? (
            <NewsFeed
              posts={visiblePosts}
              totalCount={posts.length}
              onLike={handleLike}
              onSave={handleSave}
              onDelete={handleDeletePost}
              searchQuery={searchQuery}
              activeFilterLabel={activeFilterLabel}
              hasActiveFilter={hasActiveFilter}
              onResetFilters={handleResetFilters}
              highlightedPostId={highlightedPostId}
            />
          ) : (
            <section
              className="empty-state hidden-feed-state"
              aria-label="Bảng tin đang ẩn"
            >
              <div className="empty-state-icon" aria-hidden="true">
                <EyeOffIcon size={20} />
              </div>
              <h3>Bảng tin đang được ẩn</h3>
              <p>
                Bấm &ldquo;Hiện bảng tin&rdquo; để xem lại {posts.length} bài viết
                của lớp.
              </p>
              <button
                type="button"
                className="empty-reset-btn"
                onClick={() => setShowFeed(true)}
              >
                <EyeIcon size={14} />
                <span>Hiện bảng tin</span>
              </button>
            </section>
          )}
        </main>

        <RightSidebar
          topPosts={topPosts}
          keywords={SUGGESTED_KEYWORDS}
          topAuthors={topAuthors}
          searchQuery={searchQuery}
          onSelectKeyword={handleSelectKeyword}
          onSelectAuthor={handleSelectAuthor}
          onSelectTopPost={handleSelectTopPost}
        />
      </div>

      <Footer />

      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}
    </>
  );
}

export default App;
