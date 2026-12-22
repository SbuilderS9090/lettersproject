import { EyeIcon, EyeOffIcon, SearchIcon, XIcon } from "./Icons";

function SearchBar({
  query,
  onQueryChange,
  topics,
  selectedTopic,
  onTopicChange,
  onlyLiked,
  onOnlyLikedChange,
  sortBy,
  onSortChange,
  showFeed,
  onToggleFeed,
}) {
  function handleKeyDown(event) {
    if (event.key === "Escape" && query) {
      onQueryChange("");
    }
  }

  return (
    <section className="toolbar" aria-label="Tìm kiếm và bộ lọc bảng tin">
      <div className="toolbar-top">
        <div className="search-field" role="search">
          <span className="search-icon" aria-hidden="true">
            <SearchIcon size={16} />
          </span>
          <label htmlFor="post-search-input" className="sr-only">
            Tìm kiếm bài viết
          </label>
          <input
            id="post-search-input"
            type="text"
            className="search-input"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tìm theo nội dung, tác giả hoặc chủ đề..."
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onQueryChange("")}
              aria-label="Xóa từ khóa tìm kiếm"
              title="Xóa tìm kiếm (Esc)"
            >
              <XIcon size={14} />
            </button>
          )}
        </div>

        {showFeed && (
          <div className="sort-control">
            <label htmlFor="sort-select" className="sr-only">
              Sắp xếp bài viết
            </label>
            <select
              id="sort-select"
              className="sort-select"
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value)}
            >
              <option value="newest">Mới nhất</option>
              <option value="popular">Nhiều lượt thích</option>
            </select>
          </div>
        )}

        <button
          type="button"
          className="toggle-feed-btn"
          aria-expanded={showFeed}
          onClick={onToggleFeed}
        >
          {showFeed ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
          <span>{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}</span>
        </button>
      </div>

      {showFeed && (
        <div className="toolbar-filters">
          <div className="topic-filter-group">
            <label htmlFor="topic-filter">Chủ đề:</label>
            <select
              id="topic-filter"
              className="topic-select"
              value={selectedTopic}
              onChange={(event) => onTopicChange(event.target.value)}
            >
              {topics.map((topicItem) => (
                <option key={topicItem} value={topicItem}>
                  {topicItem}
                </option>
              ))}
            </select>
          </div>

          <label className="liked-only-checkbox">
            <input
              type="checkbox"
              checked={onlyLiked}
              onChange={(event) => onOnlyLikedChange(event.target.checked)}
            />
            <span>Chỉ xem bài đã thích</span>
          </label>
        </div>
      )}
    </section>
  );
}

export default SearchBar;
