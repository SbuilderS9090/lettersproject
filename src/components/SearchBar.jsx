import { EyeIcon, EyeOffIcon, SearchIcon, XIcon } from "./Icons";

function SearchBar({
  query,
  onQueryChange,
  topics,
  selectedTopic,
  onTopicChange,
  onlyLiked,
  onOnlyLikedChange,
  likedCount,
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
          <div className="topic-list" role="group" aria-label="Lọc theo chủ đề">
            {topics.map((topicItem) => {
              const isActive = selectedTopic === topicItem;
              return (
                <button
                  key={topicItem}
                  type="button"
                  className={`filter-chip${isActive ? " is-active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => onTopicChange(topicItem)}
                >
                  {topicItem}
                </button>
              );
            })}
            <button
              type="button"
              className={`filter-chip${onlyLiked ? " is-active" : ""}`}
              aria-pressed={onlyLiked}
              onClick={() => onOnlyLikedChange(!onlyLiked)}
            >
              Đã thích{likedCount > 0 ? ` (${likedCount})` : ""}
            </button>
          </div>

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
        </div>
      )}
    </section>
  );
}

export default SearchBar;
