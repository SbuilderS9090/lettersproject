import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import LeftSidebar from "./components/LeftSidebar";
import SearchBar from "./components/SearchBar";
import CreatePostBox from "./components/CreatePostBox";
import NewsFeed from "./components/NewsFeed";
import RightSidebar from "./components/RightSidebar";
import Footer from "./components/Footer";
import { EyeIcon, EyeOffIcon } from "./components/Icons";
import { initialPosts, POST_TOPICS, SUGGESTED_KEYWORDS } from "./data/posts";
import {
  filterAndSortPosts,
  getTopAuthors,
  getTopicCounts,
  getTopPosts,
} from "./utils/search";

const STORAGE_KEY = "letters_social_posts_v1";

function loadInitialPosts() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialPosts;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Bỏ qua lỗi đọc localStorage ở môi trường hạn chế
  }
  return initialPosts;
}

function App() {
  const [posts, setPosts] = useState(loadInitialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [onlyLiked, setOnlyLiked] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [highlightedPostId, setHighlightedPostId] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // Bỏ qua lỗi ghi localStorage
    }
  }, [posts]);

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

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;
        const nextLiked = !post.liked;
        return {
          ...post,
          liked: nextLiked,
          likes: Math.max(0, post.likes + (nextLiked ? 1 : -1)),
        };
      })
    );
  }

  function handleSave(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, saved: !post.saved } : post
      )
    );
  }

  function handleCreatePost({ author, topic, content }) {
    const nextId =
      posts.reduce((maxId, post) => Math.max(maxId, post.id), 0) + 1;

    const newPost = {
      id: nextId,
      author,
      topic,
      content,
      time: "Vừa xong",
      likes: 0,
      liked: false,
      saved: false,
      isCustom: true,
    };

    setPosts((prev) => [newPost, ...prev]);
    setShowFeed(true);
    setSelectedTopic("Tất cả");
    setOnlyLiked(false);
    setOnlySaved(false);
    setSearchQuery("");
    setSortBy("newest");
    setHighlightedPostId(nextId);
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
    setOnlyLiked(false);
    setOnlySaved(false);
    setShowFeed(true);
  }

  function handleToggleLiked() {
    setOnlyLiked((prev) => !prev);
    setOnlySaved(false);
    setSelectedTopic("Tất cả");
    setShowFeed(true);
  }

  function handleToggleSaved() {
    setOnlySaved((prev) => !prev);
    setOnlyLiked(false);
    setSelectedTopic("Tất cả");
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

  const hasLocalChanges = useMemo(
    () =>
      posts.length !== initialPosts.length ||
      posts.some((post) => post.liked || post.saved || post.isCustom),
    [posts]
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
  if (onlyLiked) activeFilterLabel = "Bài viết đã thích";
  else if (onlySaved) activeFilterLabel = "Bài viết đã lưu";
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
      />

      <div className="layout-shell">
        <LeftSidebar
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
          onToggleLiked={handleToggleLiked}
          onToggleSaved={handleToggleSaved}
          hasLocalChanges={hasLocalChanges}
          onResetSampleData={handleResetSampleData}
        />

        <main className="main-column">
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showFeed={showFeed}
            onToggleFeed={() => setShowFeed((prev) => !prev)}
          />

          <CreatePostBox topics={POST_TOPICS} onCreatePost={handleCreatePost} />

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
    </>
  );
}

export default App;
