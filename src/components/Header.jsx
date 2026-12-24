import { LogInIcon, LogOutIcon, MailIcon } from "./Icons";
import { getInitials } from "../utils/search";

function Header({
  totalPosts,
  likedCount,
  savedCount,
  currentUser,
  onOpenAuth,
  onLogout,
}) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <h1 className="header-title">
            <span className="brand-badge" aria-hidden="true">
              <MailIcon size={17} />
            </span>
            <span>Letters Social Mini</span>
          </h1>
          <p className="header-subtitle">Bảng tin lớp Ứng dụng Web</p>
        </div>

        <div className="header-right">
          <div className="header-stats" aria-label="Thống kê bảng tin">
            <span>{totalPosts} bài viết</span>
            <span className="header-stats-sep" aria-hidden="true">
              ·
            </span>
            <span>{likedCount} đã thích</span>
            <span className="header-stats-sep" aria-hidden="true">
              ·
            </span>
            <span>{savedCount} đã lưu</span>
          </div>

          {currentUser ? (
            <div className="header-user-pill">
              <span className="header-user-avatar" aria-hidden="true">
                {getInitials(currentUser.name)}
              </span>
              <span className="header-user-name">{currentUser.name}</span>
              <button
                type="button"
                className="header-logout-btn"
                onClick={onLogout}
                title="Đăng xuất"
                aria-label="Đăng xuất"
              >
                <LogOutIcon size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="header-login-btn"
              onClick={() => onOpenAuth("login")}
            >
              <LogInIcon size={14} />
              <span>Đăng nhập</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
