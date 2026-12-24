/**
 * Lấy hai chữ cái đầu làm ảnh đại diện viết tắt từ họ tên.
 */
export function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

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
 * Lọc và sắp xếp danh sách bài viết theo từ khóa, chủ đề, trạng thái thích/lưu và thứ tự.
 */
export function filterAndSortPosts(
  posts,
  { query = "", topic = "Tất cả", onlyLiked = false, onlySaved = false, sortBy = "newest" }
) {
  const normalizedQuery = normalizeVietnamese(query).trim();

  const filtered = posts.filter((post) => {
    if (topic !== "Tất cả" && post.topic !== topic) {
      return false;
    }

    if (onlyLiked && !post.liked) {
      return false;
    }

    if (onlySaved && !post.saved) {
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

    const aIsRemote = a.source === "api";
    const bIsRemote = b.source === "api";
    if (aIsRemote !== bIsRemote) {
      return aIsRemote ? 1 : -1;
    }

    const aKey = Number(a.sortKey ?? a.id);
    const bKey = Number(b.sortKey ?? b.id);
    if (Number.isFinite(aKey) && Number.isFinite(bKey)) {
      return bKey - aKey;
    }
    return String(b.id).localeCompare(String(a.id));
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

/**
 * Đếm số lượng bài viết theo từng chủ đề.
 */
export function getTopicCounts(posts, topics) {
  const counts = {};
  topics.forEach((topic) => {
    counts[topic] = topic === "Tất cả" ? posts.length : 0;
  });

  posts.forEach((post) => {
    if (post.topic && Object.hasOwn(counts, post.topic)) {
      counts[post.topic] += 1;
    }
  });

  return counts;
}

/**
 * Lấy danh sách bài viết có nhiều lượt thích nhất.
 */
export function getTopPosts(posts, limit = 4) {
  return [...posts]
    .sort((a, b) => {
      if (b.likes !== a.likes) return b.likes - a.likes;
      const aKey = Number(a.sortKey ?? a.id);
      const bKey = Number(b.sortKey ?? b.id);
      if (Number.isFinite(aKey) && Number.isFinite(bKey)) return bKey - aKey;
      return String(b.id).localeCompare(String(a.id));
    })
    .slice(0, limit);
}

/**
 * Thống kê những thành viên đăng bài tích cực nhất theo số bài viết và tổng lượt thích.
 */
export function getTopAuthors(posts, limit = 5) {
  const authorMap = new Map();

  posts.forEach((post) => {
    const name = post.author?.trim();
    if (!name) return;

    const existing = authorMap.get(name) || { author: name, postCount: 0, totalLikes: 0 };
    existing.postCount += 1;
    existing.totalLikes += post.likes || 0;
    authorMap.set(name, existing);
  });

  return [...authorMap.values()]
    .sort((a, b) => {
      if (b.postCount !== a.postCount) return b.postCount - a.postCount;
      if (b.totalLikes !== a.totalLikes) return b.totalLikes - a.totalLikes;
      return a.author.localeCompare(b.author, "vi");
    })
    .slice(0, limit);
}
