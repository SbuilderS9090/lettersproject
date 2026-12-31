import { useState } from "react";
import { MapPinIcon, XIcon } from "./Icons";

function CreatePostBox({
  topics,
  currentUser,
  onCreatePost,
  onCancel,
  onOpenAuth,
  submitting = false,
  submitError = "",
  attachedLocation = null,
  onClearLocation,
}) {
  const selectableTopics = topics.filter((topic) => topic !== "Tất cả");
  const [author, setAuthor] = useState("");
  const [topic, setTopic] = useState(selectableTopics[0] || "Chia sẻ");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const cleanAuthor = currentUser ? currentUser.name : author.trim();
    const cleanContent = content.trim();

    if (!cleanAuthor) {
      setError("Vui lòng nhập tên của bạn hoặc đăng nhập.");
      return;
    }

    if (cleanContent.length < 6) {
      setError("Nội dung bài viết cần ít nhất 6 ký tự.");
      return;
    }

    setError("");
    const result = await onCreatePost({
      author: cleanAuthor,
      topic,
      content: cleanContent,
    });

    if (result?.ok !== false) {
      setContent("");
      setError("");
    }
  }

  function handleCancel() {
    setError("");
    onCancel?.();
  }

  const displayedError = error || submitError;

  return (
    <section className="composer-card composer-expanded" aria-label="Tạo bài viết mới">
      <div className="composer-header">
        <h2>Đăng bài viết mới</h2>
        <button
          type="button"
          className="composer-close-btn"
          onClick={handleCancel}
          disabled={submitting}
          aria-label="Đóng biểu mẫu"
        >
          <XIcon size={15} />
        </button>
      </div>

      <form className="composer-form" onSubmit={handleSubmit}>
        <div className="composer-row">
          <div className="composer-field">
            {currentUser ? (
              <>
                <span className="composer-field-label">Đăng với tư cách</span>
                <div className="composer-signed-author">
                  <strong>{currentUser.name}</strong>
                  <span>{currentUser.email}</span>
                </div>
              </>
            ) : (
              <>
                <div className="composer-label-row">
                  <label htmlFor="composer-author">Tên của bạn</label>
                  <button
                    type="button"
                    className="composer-inline-login"
                    onClick={() => onOpenAuth?.("login")}
                    disabled={submitting}
                  >
                    Đăng nhập nhanh
                  </button>
                </div>
                <input
                  id="composer-author"
                  type="text"
                  value={author}
                  disabled={submitting}
                  onChange={(event) => {
                    setAuthor(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  maxLength={50}
                />
              </>
            )}
          </div>

          <div className="composer-field composer-topic-field">
            <label htmlFor="composer-topic">Chủ đề</label>
            <select
              id="composer-topic"
              value={topic}
              disabled={submitting}
              onChange={(event) => setTopic(event.target.value)}
            >
              {selectableTopics.map((topicItem) => (
                <option key={topicItem} value={topicItem}>
                  {topicItem}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="composer-field">
          <label htmlFor="composer-content">Nội dung</label>
          <textarea
            id="composer-content"
            rows={3}
            value={content}
            disabled={submitting}
            onChange={(event) => {
              setContent(event.target.value);
              if (error) setError("");
            }}
            placeholder="Viết chia sẻ ngắn gọn, rõ ràng..."
            maxLength={500}
          />
        </div>

        {attachedLocation && (
          <div className="attached-location-pill">
            <span className="attached-location-text">
              <MapPinIcon size={14} />
              <span>
                Vị trí đính kèm: {attachedLocation.lat.toFixed(5)},{" "}
                {attachedLocation.lng.toFixed(5)}
                {attachedLocation.placeName
                  ? ` · ${attachedLocation.placeName}`
                  : ""}
              </span>
            </span>
            {onClearLocation && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={onClearLocation}
                disabled={submitting}
                aria-label="Gỡ vị trí đính kèm"
              >
                <XIcon size={13} />
              </button>
            )}
          </div>
        )}

        {displayedError && (
          <p className="composer-error" role="alert">
            {displayedError}
          </p>
        )}

        <div className="composer-actions">
          <span className="composer-char-count">{content.length}/500</span>
          <div className="composer-action-buttons">
            <button
              type="button"
              className="composer-cancel-btn"
              onClick={handleCancel}
              disabled={submitting}
            >
              Hủy
            </button>
            <button
              type="submit"
              className="composer-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Đang gửi..." : "Đăng bài"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

export default CreatePostBox;
