import {
  BookmarkIcon,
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
  onSelectAll,
  onSelectTopic,
  onToggleLiked,
  onToggleSaved,
  hasLocalChanges,
  onResetSampleData,
}) {
  const isAllActive = selectedTopic === "Tất cả" && !onlyLiked && !onlySaved;
  const subTopics = topics.filter((topic) => topic !== "Tất cả");

  return (
    <aside className="sidebar sidebar-left" aria-label="Điều hướng và thống kê">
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

      <div className="sidebar-card sidebar-stats-card">
        <div className="sidebar-card-header">
          <h2 className="sidebar-heading">Tổng quan lớp</h2>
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

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-value">{totalPosts}</span>
            <span className="stat-label">Bài viết</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{totalLikes}</span>
            <span className="stat-label">Lượt thích</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{likedCount}</span>
            <span className="stat-label">Bạn đã thích</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{savedCount}</span>
            <span className="stat-label">Đã lưu</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default LeftSidebar;
