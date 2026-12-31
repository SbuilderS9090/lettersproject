import { Link } from "react-router-dom";
import LeftSidebar from "../components/LeftSidebar";
import SearchBar from "../components/SearchBar";
import NewsFeed from "../components/NewsFeed";
import RightSidebar from "../components/RightSidebar";
import { EyeIcon, EyeOffIcon, PlusIcon, RotateCcwIcon } from "../components/Icons";

function HomePage({
  posts,
  visiblePosts,
  topics,
  keywords,
  topicCounts,
  topPosts,
  topAuthors,
  users,
  currentUser,
  myPostsCount,
  likedCount,
  savedCount,
  totalLikes,
  localPostCount,
  apiPostCount,
  hasLocalChanges,
  hasActiveFilter,
  activeFilterLabel,
  searchQuery,
  selectedTopic,
  onlyLiked,
  onlySaved,
  sortBy,
  showFeed,
  apiState,
  highlightedPostId,
  onSearchChange,
  onSelectAll,
  onSelectTopic,
  onToggleLiked,
  onToggleSaved,
  onSortChange,
  onToggleFeed,
  onResetFilters,
  onResetSampleData,
  onReloadApi,
  onLike,
  onSave,
  onDelete,
  onOpenAuth,
  onLogout,
  onQuickLogin,
  onSelectMyPosts,
  onSelectKeyword,
  onSelectAuthor,
  onSelectTopPost,
}) {
  return (
    <div className="layout-shell">
      <LeftSidebar
        currentUser={currentUser}
        myPostsCount={myPostsCount}
        onOpenAuth={onOpenAuth}
        onLogout={onLogout}
        onSelectMyPosts={onSelectMyPosts}
        topics={topics}
        topicCounts={topicCounts}
        selectedTopic={selectedTopic}
        onlyLiked={onlyLiked}
        onlySaved={onlySaved}
        likedCount={likedCount}
        savedCount={savedCount}
        totalPosts={posts.length}
        totalLikes={totalLikes}
        localPostCount={localPostCount}
        apiPostCount={apiPostCount}
        topPost={topPosts[0] || null}
        topAuthor={topAuthors[0] || null}
        onSelectAll={onSelectAll}
        onSelectTopic={onSelectTopic}
        onToggleLiked={onToggleLiked}
        onToggleSaved={onToggleSaved}
        onSelectTopPost={onSelectTopPost}
        onSelectAuthor={onSelectAuthor}
        hasLocalChanges={hasLocalChanges}
        onResetSampleData={onResetSampleData}
      />

      <main className="main-column">
        <SearchBar
          query={searchQuery}
          onQueryChange={onSearchChange}
          topics={topics}
          selectedTopic={selectedTopic}
          onTopicChange={onSelectTopic}
          onlyLiked={onlyLiked}
          onOnlyLikedChange={onToggleLiked}
          sortBy={sortBy}
          onSortChange={onSortChange}
          showFeed={showFeed}
          onToggleFeed={onToggleFeed}
        />

        <div className="composer-card composer-bar">
          <span className="composer-bar-text">
            {currentUser
              ? `Chia sẻ bài viết với tư cách ${currentUser.name}`
              : "Chia sẻ ghi chú, kinh nghiệm hoặc câu hỏi với lớp"}
          </span>
          <Link to="/create" className="toggle-form-btn link-btn">
            <PlusIcon size={15} />
            <span>Tạo bài viết</span>
          </Link>
        </div>

        <div className="api-sync-bar" aria-live="polite">
          <div className="api-sync-meta">
            <span className="api-source-badge">Cục bộ: {localPostCount}</span>
            <span className="api-source-badge">API: {apiPostCount}</span>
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
            onClick={onReloadApi}
          >
            <RotateCcwIcon size={13} />
            <span>{apiState.loading ? "Đang tải..." : "Tải lại từ API"}</span>
          </button>
        </div>

        {showFeed ? (
          <NewsFeed
            posts={visiblePosts}
            totalCount={posts.length}
            onLike={onLike}
            onSave={onSave}
            onDelete={onDelete}
            searchQuery={searchQuery}
            activeFilterLabel={activeFilterLabel}
            hasActiveFilter={hasActiveFilter}
            onResetFilters={onResetFilters}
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
              onClick={onToggleFeed}
            >
              <EyeIcon size={14} />
              <span>Hiện bảng tin</span>
            </button>
          </section>
        )}
      </main>

      <RightSidebar
        topPosts={topPosts}
        keywords={keywords}
        topAuthors={topAuthors}
        users={users}
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSelectKeyword={onSelectKeyword}
        onSelectAuthor={onSelectAuthor}
        onSelectTopPost={onSelectTopPost}
        onQuickLogin={onQuickLogin}
      />
    </div>
  );
}

export default HomePage;
