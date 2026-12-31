import { Link } from "react-router-dom";
import { getInitials, normalizeVietnamese } from "../utils/search";
import { LogInIcon, LogOutIcon, UserIcon } from "../components/Icons";

function ProfilePage({
  currentUser,
  posts,
  likedCount,
  savedCount,
  onOpenAuth,
  onLogout,
}) {
  const displayName = currentUser?.name || "Trần Bình Trọng";
  const displayEmail = currentUser?.email || "TranBinhTrong@class.edu.vn";
  const displayRole = currentUser?.role || "Nhà phát triển · Sinh viên";

  const normName = normalizeVietnamese(displayName);
  const userPosts = posts.filter(
    (post) =>
      (currentUser?.email && post.authorEmail === currentUser.email) ||
      normalizeVietnamese(post.author) === normName
  );
  const userLikesTotal = userPosts.reduce(
    (sum, post) => sum + (post.likes || 0),
    0
  );

  return (
    <main className="page-container">
      <section className="page-card" aria-label="Hồ sơ cá nhân">
        <div className="profile-hero">
          <span className="profile-avatar" aria-hidden="true">
            {getInitials(displayName)}
          </span>
          <div className="profile-hero-info">
            <h2>{displayName}</h2>
            <p className="page-subtitle">
              {displayRole} · {displayEmail}
            </p>
            <span className="api-source-badge">
              Ngành: Lập trình Web · Letters Social Mini 5.0
            </span>
          </div>

          <div className="profile-hero-actions">
            {currentUser ? (
              <button
                type="button"
                className="auth-card-logout-btn"
                onClick={onLogout}
              >
                <LogOutIcon size={14} />
                <span>Đăng xuất</span>
              </button>
            ) : (
              <button
                type="button"
                className="auth-card-primary-btn"
                onClick={() => onOpenAuth("login")}
              >
                <LogInIcon size={14} />
                <span>Đăng nhập</span>
              </button>
            )}
          </div>
        </div>

        <div className="profile-stats-grid">
          <div className="overview-metric">
            <span>Bài viết của bạn</span>
            <strong>{userPosts.length}</strong>
          </div>
          <div className="overview-metric">
            <span>Tổng thích nhận được</span>
            <strong>{userLikesTotal}</strong>
          </div>
          <div className="overview-metric">
            <span>Bài bạn đã thích</span>
            <strong>{likedCount}</strong>
          </div>
          <div className="overview-metric">
            <span>Bài đã lưu</span>
            <strong>{savedCount}</strong>
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="page-section-block">
          <h3>
            <UserIcon size={15} />
            <span>Thông tin nhà phát triển</span>
          </h3>
          <p className="page-body-text">
            <strong>Trần Bình Trọng</strong> — Sinh viên lớp{" "}
            <strong>Ứng dụng Web</strong>. Xây dựng{" "}
            <strong>Letters Social Mini 5.0</strong> theo phong cách tối Discord,
            tích hợp đầy đủ quản lý state, tìm kiếm tiếng Việt không dấu, đăng
            nhập tài khoản cục bộ, đồng bộ REST API, bản đồ Mapbox và điều hướng
            SPA với React Router.
          </p>
        </div>

        <div className="sidebar-divider" />

        <div className="page-section-block">
          <div className="page-header-row">
            <h3>Bài viết gần đây của {displayName}</h3>
            <Link to="/create" className="page-secondary-link">
              + Đăng bài mới
            </Link>
          </div>

          {userPosts.length > 0 ? (
            <div className="profile-posts-list">
              {userPosts.map((post) => (
                <article key={post.id} className="profile-post-item">
                  <div className="profile-post-meta">
                    <span className="post-topic">{post.topic}</span>
                    <span className="post-time">
                      {post.time} · {post.likes} lượt thích
                    </span>
                  </div>
                  <p>{post.content}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="page-subtitle">
              Chưa có bài viết nào dưới tên tài khoản này.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default ProfilePage;
