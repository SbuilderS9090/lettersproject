import { useState } from "react";
import { BookmarkIcon, ClockIcon, HeartIcon, MapPinIcon, TrashIcon } from "./Icons";
import { findHighlightRanges, getInitials } from "../utils/search";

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

function PostCard({
  post,
  onLike,
  onSave,
  onDelete,
  searchQuery = "",
  isFocused = false,
}) {
  const [expanded, setExpanded] = useState(false);
  const isLiked = Boolean(post.liked);
  const isSaved = Boolean(post.saved);
  const isLongPost = post.content.length > 120;
  const displayedContent =
    expanded || !isLongPost
      ? post.content
      : `${post.content.slice(0, 120)}...`;

  return (
    <article
      id={`post-${post.id}`}
      className={`post-card${isFocused ? " is-focused" : ""}`}
    >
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
        <HighlightedText text={displayedContent} query={searchQuery} />
      </p>

      {isLongPost && (
        <button
          type="button"
          className="read-more-btn"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Thu gọn" : "Xem thêm"}
        </button>
      )}

      {post.location && (
        <p
          className="post-location-badge"
          title={`Tọa độ: ${post.location.lat.toFixed(5)}, ${post.location.lng.toFixed(5)}`}
        >
          <MapPinIcon size={13} />
          <span>
            Có vị trí đính kèm ({post.location.lat.toFixed(4)},{" "}
            {post.location.lng.toFixed(4)})
          </span>
        </p>
      )}

      <div className="post-actions">
        <span className="post-likes-count">{post.likes} lượt thích</span>

        <div className="post-action-buttons">
          {post.isCustom && onDelete && (
            <button
              type="button"
              className="delete-post-btn"
              onClick={() => onDelete(post.id)}
              aria-label="Xóa bài viết này"
              title="Xóa bài viết"
            >
              <TrashIcon size={14} />
            </button>
          )}

          <button
            type="button"
            className={`save-btn${isSaved ? " is-saved" : ""}`}
            aria-pressed={isSaved}
            onClick={() => onSave(post.id)}
          >
            <BookmarkIcon size={14} filled={isSaved} />
            <span>{isSaved ? "Đã lưu" : "Lưu"}</span>
          </button>

          <button
            type="button"
            className={`like-btn${isLiked ? " is-liked" : ""}`}
            aria-pressed={isLiked}
            onClick={() => onLike(post.id)}
          >
            <HeartIcon size={14} filled={isLiked} />
            <span>
              {isLiked ? "Đã thích" : "Thích"} ({post.likes})
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
