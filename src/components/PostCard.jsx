import { ClockIcon, HeartIcon } from "./Icons";

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);
  const isLiked = Boolean(post.liked);

  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="post-author">
          <span className="avatar" aria-hidden="true">
            {getInitials(post.author)}
          </span>
          <strong>{post.author}</strong>
        </div>
        <span className="post-time">
          <ClockIcon size={13} />
          <span>{post.time}</span>
        </span>
      </div>
      <p>{post.content}</p>
      <div className="post-actions">
        <span>{post.likes} lượt thích</span>
        <button
          type="button"
          className={`like-btn${isLiked ? " is-liked" : ""}`}
          aria-pressed={isLiked}
          onClick={() => onLike(post.id)}
        >
          <HeartIcon size={14} filled={isLiked} />
          <span>{isLiked ? "Đã thích" : "Thích"}</span>
        </button>
      </div>
    </article>
  );
}
export default PostCard;
