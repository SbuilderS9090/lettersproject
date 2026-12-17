/**
 * Chuyển chuỗi tiếng Việt về dạng chữ thường không dấu để tìm kiếm linh hoạt.
 */
export function normalizeVietnamese(text = "") {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

/**
 * Lọc và sắp xếp danh sách bài viết theo từ khóa, chủ đề, trạng thái thích và thứ tự.
 */
export function filterAndSortPosts(posts, { query = "", topic = "Tất cả", onlyLiked = false, sortBy = "newest" }) {
  const normalizedQuery = normalizeVietnamese(query).trim();

  const filtered = posts.filter((post) => {
    if (topic !== "Tất cả" && post.topic !== topic) {
      return false;
    }

    if (onlyLiked && !post.liked) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      normalizeVietnamese(post.author).includes(normalizedQuery) ||
      normalizeVietnamese(post.content).includes(normalizedQuery) ||
      normalizeVietnamese(post.topic).includes(normalizedQuery)
    );
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === "popular") {
      if (b.likes !== a.likes) return b.likes - a.likes;
    }
    return b.id - a.id;
  });
}

/**
 * Tìm các khoảng chỉ số [start, end] trên chuỗi NFC gốc khớp với từ khóa (không phân biệt dấu).
 */
export function findHighlightRanges(text, query) {
  const normalizedQuery = normalizeVietnamese(query).trim();
  if (!normalizedQuery) return [];

  const source = String(text).normalize("NFC");
  let normalizedSource = "";
  const indexMap = [];

  for (let i = 0; i < source.length; ) {
    const codePoint = source.codePointAt(i);
    const char = String.fromCodePoint(codePoint);
    const charLen = char.length;
    const normChar = normalizeVietnamese(char);

    for (let k = 0; k < normChar.length; k += 1) {
      normalizedSource += normChar[k];
      indexMap.push([i, i + charLen]);
    }

    i += charLen;
  }

  const ranges = [];
  let searchStart = 0;

  while (searchStart <= normalizedSource.length - normalizedQuery.length) {
    const matchIndex = normalizedSource.indexOf(normalizedQuery, searchStart);
    if (matchIndex === -1) break;

    const origStart = indexMap[matchIndex][0];
    const origEnd = indexMap[matchIndex + normalizedQuery.length - 1][1];
    ranges.push([origStart, origEnd]);
    searchStart = matchIndex + normalizedQuery.length;
  }

  return ranges;
}
