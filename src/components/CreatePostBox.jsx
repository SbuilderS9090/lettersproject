import { useState } from "react";
import { XIcon } from "./Icons";

function CreatePostBox({ topics, onCreatePost, onCancel }) {
  const selectableTopics = topics.filter((topic) => topic !== "Tất cả");
  const [author, setAuthor] = useState("");
  const [topic, setTopic] = useState(selectableTopics[0] || "Chia sẻ");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanAuthor = author.trim();
    const cleanContent = content.trim();

    if (!cleanAuthor) {
      setError("Vui lòng nhập tên của bạn.");
      return;
    }

    if (cleanContent.length < 6) {
      setError("Nội dung bài viết cần ít nhất 6 ký tự.");
      return;
    }

    onCreatePost({
      author: cleanAuthor,
      topic,
      content: cleanContent,
    });

    setContent("");
    setError("");
  }

  function handleCancel() {
    setError("");
    onCancel?.();
  }

  return (
    <section className="composer-card composer-expanded" aria-label="Tạo bài viết mới">
      <div className="composer-header">
        <h2>Đăng bài viết mới</h2>
        <button
          type="button"
          className="composer-close-btn"
          onClick={handleCancel}
          aria-label="Đóng biểu mẫu"
        >
          <XIcon size={15} />
        </button>
      </div>

      <form className="composer-form" onSubmit={handleSubmit}>
        <div className="composer-row">
          <div className="composer-field">
            <label htmlFor="composer-author">Tên của bạn</label>
            <input
              id="composer-author"
              type="text"
              value={author}
              onChange={(event) => {
                setAuthor(event.target.value);
                if (error) setError("");
              }}
              placeholder="Ví dụ: Nguyễn Văn An"
              maxLength={50}
            />
          </div>

          <div className="composer-field composer-topic-field">
            <label htmlFor="composer-topic">Chủ đề</label>
            <select
              id="composer-topic"
              value={topic}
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
            onChange={(event) => {
              setContent(event.target.value);
              if (error) setError("");
            }}
            placeholder="Viết chia sẻ ngắn gọn, rõ ràng..."
            maxLength={500}
          />
        </div>

        {error && (
          <p className="composer-error" role="alert">
            {error}
          </p>
        )}

        <div className="composer-actions">
          <span className="composer-char-count">{content.length}/500</span>
          <div className="composer-action-buttons">
            <button type="button" className="composer-cancel-btn" onClick={handleCancel}>
              Hủy
            </button>
            <button type="submit" className="composer-submit-btn">
              Đăng bài
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

export default CreatePostBox;
