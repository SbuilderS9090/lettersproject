import { useEffect } from "react";
import PostCard from "./PostCard";
import { FeedIcon, RotateCcwIcon, SearchIcon } from "./Icons";

function NewsFeed({
  posts,
  totalCount,
  onLike,
  onSave,
  onDelete,
  searchQuery,
  activeFilterLabel,
  hasActiveFilter,
  onResetFilters,
  highlightedPostId,
}) {
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  if (posts.length === 0) {
    return (
      <section className="feed" aria-label="Danh sách bài viết">
        <div className="empty-state empty-feed" role="status">
          <div className="empty-state-icon" aria-hidden="true">
            <SearchIcon size={20} />
          </div>
          <h3>
            {hasActiveFilter
              ? "Không tìm thấy bài viết phù hợp"
              : "Bảng tin đang trống"}
          </h3>
          <p>
            {!hasActiveFilter
              ? "Chưa có bài viết nào. Hãy đăng bài đầu tiên!"
              : searchQuery.trim()
                ? `Không có bài viết nào khớp với "${searchQuery.trim()}".`
                : "Chưa có bài viết nào trong bộ lọc hiện tại."}
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              className="empty-reset-btn"
              onClick={onResetFilters}
            >
              <RotateCcwIcon size={14} />
              <span>Xem tất cả bài viết</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  const countLabel = hasActiveFilter
    ? `Đang hiển thị ${posts.length}/${totalCount} bài viết`
    : `Đang hiển thị ${totalCount}/${totalCount} bài viết`;

  return (
    <section className="feed" aria-label="Danh sách bài viết">
      <div className="feed-header">
        <h2 className="feed-title">
          <FeedIcon size={16} />
          <span>{activeFilterLabel || "Bảng tin"}</span>
          <span className="feed-count">{countLabel}</span>
        </h2>

        {hasActiveFilter && (
          <button
            type="button"
            className="reset-filter-btn"
            onClick={onResetFilters}
          >
            <RotateCcwIcon size={13} />
            <span>Đặt lại bộ lọc</span>
          </button>
        )}
      </div>

      <div className="feed-list">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={onLike}
            onSave={onSave}
            onDelete={onDelete}
            searchQuery={searchQuery}
            isFocused={post.id === highlightedPostId}
          />
        ))}
      </div>
    </section>
  );
}

export default NewsFeed;
