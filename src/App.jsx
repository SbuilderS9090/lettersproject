import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { EyeIcon, EyeOffIcon } from "./components/Icons";
import { initialPosts, POST_TOPICS } from "./data/posts";
import { filterAndSortPosts } from "./utils/search";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [onlyLiked, setOnlyLiked] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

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

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedTopic("Tất cả");
    setOnlyLiked(false);
  }

  const likedCount = useMemo(
    () => posts.filter((post) => Boolean(post.liked)).length,
    [posts]
  );

  const visiblePosts = useMemo(
    () =>
      filterAndSortPosts(posts, {
        query: searchQuery,
        topic: selectedTopic,
        onlyLiked,
        sortBy,
      }),
    [posts, searchQuery, selectedTopic, onlyLiked, sortBy]
  );

  const hasActiveFilter =
    Boolean(searchQuery.trim()) || selectedTopic !== "Tất cả" || onlyLiked;

  useEffect(() => {
    document.title = `Letters Social Mini — ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header totalPosts={posts.length} likedCount={likedCount} />
      <main className="page">
        <SearchBar
          query={searchQuery}
          onQueryChange={setSearchQuery}
          topics={POST_TOPICS}
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
          onlyLiked={onlyLiked}
          onOnlyLikedChange={setOnlyLiked}
          likedCount={likedCount}
          sortBy={sortBy}
          onSortChange={setSortBy}
          showFeed={showFeed}
          onToggleFeed={() => setShowFeed((prev) => !prev)}
        />

        {showFeed ? (
          <NewsFeed
            posts={visiblePosts}
            totalCount={posts.length}
            onLike={handleLike}
            searchQuery={searchQuery}
            hasActiveFilter={hasActiveFilter}
            onResetFilters={handleResetFilters}
          />
        ) : (
          <section className="empty-state hidden-feed-state" aria-label="Bảng tin đang ẩn">
            <div className="empty-state-icon" aria-hidden="true">
              <EyeOffIcon size={20} />
            </div>
            <h3>Bảng tin đang được ẩn</h3>
            <p>Bấm &ldquo;Hiện bảng tin&rdquo; để xem lại {posts.length} bài viết của lớp.</p>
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
      <Footer />
    </>
  );
}

export default App;
