import { MailIcon } from "./Icons";

function Header({ totalPosts, likedCount, savedCount }) {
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
      </div>
    </header>
  );
}

export default Header;
