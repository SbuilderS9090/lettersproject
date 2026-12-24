const ENDPOINT = "https://jsonplaceholder.typicode.com/posts";
const DEFAULT_LIMIT = 5;

/**
 * Chuẩn hóa bản ghi từ JSONPlaceholder về đúng cấu trúc thẻ bài viết của ứng dụng.
 */
export function normalizeRemotePost(record) {
  const numericId = Number(record?.id) || 0;
  return {
    id: `remote-${record.id}`,
    sortKey: numericId,
    author: `Thành viên API #${record.userId}`,
    time: "Đồng bộ API",
    topic: "Công nghệ",
    content: String(record.body || "").replace(/\s+/g, " ").trim(),
    likes: 0,
    liked: false,
    saved: false,
    source: "api",
  };
}

/**
 * Gộp danh sách bài viết mới từ API vào danh sách hiện có mà không tạo bản ghi trùng ID.
 */
export function mergeUniquePosts(existingPosts, incomingPosts) {
  const existingIds = new Set(existingPosts.map((item) => item.id));
  const freshItems = incomingPosts.filter((item) => !existingIds.has(item.id));
  if (freshItems.length === 0) return existingPosts;
  return [...existingPosts, ...freshItems];
}

/**
 * Hàm gọi HTTP JSON dùng chung, kiểm tra response.ok trước khi đọc dữ liệu.
 */
async function requestJson(url, options, fallbackMessage) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`${fallbackMessage} (HTTP ${response.status})`);
  }
  return response.json();
}

/**
 * Lấy danh sách bài viết mô phỏng qua phương thức GET.
 */
export async function fetchRemotePosts({ limit = DEFAULT_LIMIT, signal } = {}) {
  const url = `${ENDPOINT}?_limit=${encodeURIComponent(limit)}`;
  const payload = await requestJson(
    url,
    { signal },
    "Không thể tải bài viết từ máy chủ"
  );

  if (!Array.isArray(payload)) {
    throw new Error("Dữ liệu trả về từ API không đúng định dạng mảng");
  }

  return payload.map(normalizeRemotePost);
}

/**
 * Gửi dữ liệu bài viết mới qua phương thức POST (JSONPlaceholder chỉ mô phỏng).
 */
export async function publishRemotePost({ author, topic, content }) {
  return requestJson(
    ENDPOINT,
    {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({
        title: `[${topic}] ${author}`,
        body: content,
        userId: 1,
      }),
    },
    "Không thể gửi bài viết lên API"
  );
}
