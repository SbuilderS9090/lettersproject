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

  const countLabel = hasActiveFilter
    ? `${posts.length} / ${totalCount} bài viết`
    : `${totalCount} bài viết`;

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

      {posts.length > 0 ? (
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
      ) : (
        <div className="empty-state" role="status">
          <div className="empty-state-icon" aria-hidden="true">
            <SearchIcon size={20} />
          </div>
          <h3>Không tìm thấy bài viết phù hợp</h3>
          <p>
            {searchQuery.trim()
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
      )}
    </section>
  );
}

export default NewsFeed;
