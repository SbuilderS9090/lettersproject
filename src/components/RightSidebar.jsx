import { HashIcon, LogInIcon, TrendingUpIcon, UsersIcon } from "./Icons";
import { getInitials, normalizeVietnamese } from "../utils/search";

function RightSidebar({
  topPosts,
  keywords,
  topAuthors,
  users = [],
  currentUser = null,
  searchQuery,
  onSelectKeyword,
  onSelectAuthor,
  onSelectTopPost,
  onQuickLogin,
}) {
  const normalizedQuery = normalizeVietnamese(searchQuery).trim();

  return (
    <aside className="sidebar sidebar-right" aria-label="Khám phá và nổi bật">
      <div className="sidebar-card">
        <h2 className="sidebar-heading-row">
          <TrendingUpIcon size={15} />
          <span>Bài viết nổi bật</span>
        </h2>

        <div className="top-posts-list">
          {topPosts.map((post, index) => (
            <button
              key={post.id}
              type="button"
              className="top-post-item"
              onClick={() => onSelectTopPost(post)}
            >
              <span className="top-post-rank">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="top-post-body">
                <span className="top-post-excerpt">{post.content}</span>
                <span className="top-post-meta">
                  {post.author} · {post.likes} thích
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-card">
        <h2 className="sidebar-heading-row">
          <HashIcon size={15} />
          <span>Từ khóa gợi ý</span>
        </h2>

        <div className="keyword-cloud">
          {keywords.map((keyword) => {
            const isActive = normalizedQuery === normalizeVietnamese(keyword);
            return (
              <button
                key={keyword}
                type="button"
                className={`keyword-chip${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => onSelectKeyword(isActive ? "" : keyword)}
              >
                {keyword}
              </button>
            );
          })}
        </div>
      </div>

      <div className="sidebar-card">
        <h2 className="sidebar-heading-row">
          <UsersIcon size={15} />
          <span>Thành viên tích cực</span>
        </h2>

        <div className="authors-list">
          {topAuthors.map(({ author, postCount, totalLikes }) => {
            const isActive = normalizedQuery === normalizeVietnamese(author);
            return (
              <button
                key={author}
                type="button"
                className={`author-item${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => onSelectAuthor(isActive ? "" : author)}
              >
                <span className="author-mini-avatar" aria-hidden="true">
                  {getInitials(author)}
                </span>
                <span className="author-item-info">
                  <span className="author-item-name">{author}</span>
                  <span className="author-item-meta">
                    {postCount} bài · {totalLikes} lượt thích
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {users.length > 0 && onQuickLogin && (
        <div className="sidebar-card">
          <h2 className="sidebar-heading-row">
            <LogInIcon size={15} />
            <span>Đăng nhập từng tài khoản</span>
          </h2>

          <div className="quick-accounts-list">
            {users.map((user) => {
              const isCurrent = currentUser?.id === user.id;
              return (
                <button
                  key={user.id}
                  type="button"
                  className={`quick-account-item${isCurrent ? " is-current" : ""}`}
                  disabled={isCurrent}
                  onClick={() => onQuickLogin(user)}
                  title={isCurrent ? "Đang đăng nhập tài khoản này" : `Đăng nhập ${user.name}`}
                >
                  <span
                    className={`author-mini-avatar${isCurrent ? " is-online" : ""}`}
                    aria-hidden="true"
                  >
                    {getInitials(user.name)}
                  </span>
                  <span className="author-item-info">
                    <span className="author-item-name">{user.name}</span>
                    <span className="author-item-meta">{user.role || user.email}</span>
                  </span>
                  <span className={`quick-account-badge${isCurrent ? " is-current" : ""}`}>
                    {isCurrent ? "Đang dùng" : "Đăng nhập"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}

export default RightSidebar;
