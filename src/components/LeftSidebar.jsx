import { useState } from "react";
import {
  BookmarkIcon,
  ChevronDownIcon,
  FeedIcon,
  HeartIcon,
  LogInIcon,
  LogOutIcon,
  RotateCcwIcon,
  UserIcon,
} from "./Icons";
import { getInitials } from "../utils/search";

function LeftSidebar({
  currentUser,
  myPostsCount,
  onOpenAuth,
  onLogout,
  onSelectMyPosts,
  topics,
  topicCounts,
  selectedTopic,
  onlyLiked,
  onlySaved,
  likedCount,
  savedCount,
  totalPosts,
  totalLikes,
  localPostCount = 0,
  apiPostCount = 0,
  topPost = null,
  topAuthor = null,
  onSelectAll,
  onSelectTopic,
  onToggleLiked,
  onToggleSaved,
  onSelectTopPost,
  onSelectAuthor,
  hasLocalChanges,
  onResetSampleData,
}) {
  const [isOverviewOpen, setIsOverviewOpen] = useState(true);
  const isAllActive = selectedTopic === "Tất cả" && !onlyLiked && !onlySaved;
  const subTopics = topics.filter((topic) => topic !== "Tất cả");

  const mostPopularTopic = subTopics.reduce(
    (best, topicName) => {
      const count = topicCounts[topicName] ?? 0;
      if (count > best.count) return { topic: topicName, count };
      return best;
    },
    { topic: subTopics[0] || "", count: -1 }
  );

  const avgLikes =
    totalPosts > 0 ? (totalLikes / totalPosts).toFixed(1) : "0.0";

  return (
    <aside className="sidebar sidebar-left" aria-label="Điều hướng và tổng quan">
      <div className="sidebar-card auth-card">
        {currentUser ? (
          <>
            <div className="auth-user-row">
              <span className="avatar" aria-hidden="true">
                {getInitials(currentUser.name)}
              </span>
              <div className="auth-user-info">
                <strong>{currentUser.name}</strong>
                <span>{currentUser.email}</span>
              </div>
            </div>
            <div className="auth-card-actions">
              <button
                type="button"
                className="auth-card-secondary-btn"
                onClick={onSelectMyPosts}
              >
                <UserIcon size={14} />
                <span>Bài của tôi ({myPostsCount})</span>
              </button>
              <button
                type="button"
                className="auth-card-logout-btn"
                onClick={onLogout}
              >
                <LogOutIcon size={14} />
                <span>Thoát</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="sidebar-heading">Tài khoản</h2>
            <p className="auth-guest-note">
              Đăng nhập để tự điền tên khi đăng bài và lọc nhanh bài viết của bạn.
            </p>
            <div className="auth-card-actions">
              <button
                type="button"
                className="auth-card-primary-btn"
                onClick={() => onOpenAuth("login")}
              >
                <LogInIcon size={14} />
                <span>Đăng nhập</span>
              </button>
              <button
                type="button"
                className="auth-card-secondary-btn"
                onClick={() => onOpenAuth("register")}
              >
                <span>Đăng ký</span>
              </button>
            </div>
          </>
        )}
      </div>

      <div className="sidebar-card">
        <h2 className="sidebar-heading">Bộ lọc bảng tin</h2>

        <nav className="sidebar-nav" aria-label="Lọc bài viết">
          <button
            type="button"
            className={`nav-item${isAllActive ? " is-active" : ""}`}
            aria-pressed={isAllActive}
            onClick={onSelectAll}
          >
            <span className="nav-item-label">
              <FeedIcon size={15} />
              <span>Tất cả bài viết</span>
            </span>
            <span className="nav-count">{totalPosts}</span>
          </button>

          <button
            type="button"
            className={`nav-item${onlyLiked ? " is-active" : ""}`}
            aria-pressed={onlyLiked}
            onClick={onToggleLiked}
          >
            <span className="nav-item-label">
              <HeartIcon size={15} filled={onlyLiked} />
              <span>Đã thích</span>
            </span>
            <span className="nav-count">{likedCount}</span>
          </button>

          <button
            type="button"
            className={`nav-item${onlySaved ? " is-active" : ""}`}
            aria-pressed={onlySaved}
            onClick={onToggleSaved}
          >
            <span className="nav-item-label">
              <BookmarkIcon size={15} filled={onlySaved} />
              <span>Đã lưu</span>
            </span>
            <span className="nav-count">{savedCount}</span>
          </button>
        </nav>

        <div className="sidebar-divider" />

        <h3 className="sidebar-subheading">Chủ đề</h3>
        <div className="sidebar-nav sidebar-topics" role="group" aria-label="Chủ đề bài viết">
          {subTopics.map((topicItem) => {
            const isActive = selectedTopic === topicItem;
            return (
              <button
                key={topicItem}
                type="button"
                className={`nav-item${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => onSelectTopic(isActive ? "Tất cả" : topicItem)}
              >
                <span className="nav-item-label">
                  <span>{topicItem}</span>
                </span>
                <span className="nav-count">{topicCounts[topicItem] ?? 0}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="sidebar-card sidebar-overview-card">
        <div className="overview-header">
          <button
            type="button"
            className="overview-toggle-btn"
            aria-expanded={isOverviewOpen}
            onClick={() => setIsOverviewOpen((prev) => !prev)}
          >
            <span className="sidebar-heading">Tổng quan</span>
            <span
              className={`overview-chevron${isOverviewOpen ? " is-open" : ""}`}
              aria-hidden="true"
            >
              <ChevronDownIcon size={15} />
            </span>
          </button>

          {hasLocalChanges && (
            <button
              type="button"
              className="subtle-action-btn"
              onClick={onResetSampleData}
              title="Khôi phục dữ liệu mặc định ban đầu"
            >
              <RotateCcwIcon size={12} />
              <span>Mặc định</span>
            </button>
          )}
        </div>

        {isOverviewOpen && (
          <div className="overview-body">
            {mostPopularTopic.count > 0 && (
              <button
                type="button"
                className="overview-item"
                onClick={() => onSelectTopic(mostPopularTopic.topic)}
              >
                <span className="overview-item-label">Chủ đề nhiều bài nhất</span>
                <span className="overview-item-value">
                  # {mostPopularTopic.topic}
                </span>
                <span className="overview-item-meta">
                  {mostPopularTopic.count} bài viết
                </span>
              </button>
            )}

            {topPost && (
              <button
                type="button"
                className="overview-item"
                onClick={() => onSelectTopPost?.(topPost)}
              >
                <span className="overview-item-label">Bài nhiều lượt thích nhất</span>
                <span className="overview-item-value overview-excerpt">
                  {topPost.content}
                </span>
                <span className="overview-item-meta">
                  {topPost.author} · {topPost.likes} thích
                </span>
              </button>
            )}

            {topAuthor && (
              <button
                type="button"
                className="overview-item"
                onClick={() => onSelectAuthor?.(topAuthor.author)}
              >
                <span className="overview-item-label">Thành viên tích cực nhất</span>
                <span className="overview-item-value">{topAuthor.author}</span>
                <span className="overview-item-meta">
                  {topAuthor.postCount} bài · {topAuthor.totalLikes} lượt thích
                </span>
              </button>
            )}

            <div className="overview-metrics">
              <div className="overview-metric">
                <span>Tổng bài</span>
                <strong>{totalPosts}</strong>
              </div>
              <div className="overview-metric">
                <span>Tổng thích</span>
                <strong>{totalLikes}</strong>
              </div>
              <div className="overview-metric">
                <span>TB thích / bài</span>
                <strong>{avgLikes}</strong>
              </div>
              <div className="overview-metric">
                <span>Cục bộ / API</span>
                <strong>
                  {localPostCount} / {apiPostCount}
                </strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export default LeftSidebar;
