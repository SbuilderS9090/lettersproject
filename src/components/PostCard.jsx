import { ClockIcon, HeartIcon } from "./Icons";
import { findHighlightRanges } from "../utils/search";

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function HighlightedText({ text, query }) {
  const source = String(text).normalize("NFC");
  const ranges = findHighlightRanges(source, query);

  if (ranges.length === 0) {
    return source;
  }

  const segments = [];
  let cursor = 0;

  ranges.forEach(([start, end], index) => {
    if (start > cursor) {
      segments.push(source.slice(cursor, start));
    }
    segments.push(
      <mark key={`${start}-${end}-${index}`} className="search-highlight">
        {source.slice(start, end)}
      </mark>
    );
    cursor = end;
  });

  if (cursor < source.length) {
    segments.push(source.slice(cursor));
  }

  return segments;
}

function PostCard({ post, onLike, searchQuery = "" }) {
  const isLiked = Boolean(post.liked);

  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="post-author">
          <span className="avatar" aria-hidden="true">
            {getInitials(post.author)}
          </span>
          <div className="post-author-info">
            <strong>
              <HighlightedText text={post.author} query={searchQuery} />
            </strong>
            <span className="post-time">
              <ClockIcon size={12} />
              <span>{post.time}</span>
            </span>
          </div>
        </div>

        {post.topic && (
          <span className="post-topic">
            <HighlightedText text={post.topic} query={searchQuery} />
          </span>
        )}
      </div>

      <p className="post-content">
        <HighlightedText text={post.content} query={searchQuery} />
      </p>

      <div className="post-actions">
        <span className="post-likes-count">{post.likes} lượt thích</span>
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
