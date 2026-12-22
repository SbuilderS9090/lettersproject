export const POST_TOPICS = [
  "Tất cả",
  "React",
  "Giao diện",
  "JavaScript",
  "Học tập",
  "Công nghệ",
  "Chia sẻ",
];

export const SUGGESTED_KEYWORDS = [
  "React",
  "giao diện",
  "Component",
  "State",
  "Props",
  "GitHub Pages",
  "whitespace",
  "normalize",
  "test",
];

export const initialPosts = [
  {
    id: 17,
    author: "Nguyễn Minh Anh",
    time: "Hôm nay · 17:10",
    topic: "Học tập",
    content:
      "Buổi thực hành hôm nay giúp mình hiểu rõ hơn cách kết hợp điều kiện rẽ nhánh trong JSX như toán tử ba ngôi, && và render sớm bằng if để xử lý trạng thái bảng tin trống, thu gọn bài viết dài và lọc dữ liệu theo nhiều tiêu chí cùng lúc.",
    likes: 12,
    liked: false,
  },
  {
    id: 16,
    author: "Võ Gia Huy",
    time: "Hôm nay · 8:30",
    topic: "Chia sẻ",
    content:
      "Nhóm mình vừa hoàn thiện giao diện Letters Social Mini theo hướng tối giản. Ít màu nhưng đọc bài viết lâu không bị mỏi mắt, bố cục ba cột rõ ràng giúp tập trung vào nội dung chính và thao tác tìm kiếm nhanh hơn.",
    likes: 11,
    liked: false,
  },
  {
    id: 15,
    author: "Đặng Ngọc Lan",
    time: "Hôm nay · 15:55",
    topic: "React",
    content:
      "Khi lọc danh sách bài viết theo từ khóa, chủ đề và trạng thái đã thích, nên tách hàm lọc ra file riêng để code trong component gọn gàng, dễ kiểm thử và thuận tiện bảo trì khi mở rộng thêm tính năng mới.",
    likes: 16,
    liked: false,
  },
  {
    id: 14,
    author: "Bùi Tuấn Kiệt",
    time: "Hôm nay · 15:10",
    topic: "Giao diện",
    content:
      "Mẹo nhỏ về CSS: tăng line-height lên 1.6 và giữ cột đọc khoảng 680px giúp đoạn văn thoáng hơn hẳn.",
    likes: 8,
    liked: false,
  },
  {
    id: 13,
    author: "Nguyễn Thảo Vy",
    time: "Hôm nay · 14:25",
    topic: "JavaScript",
    content:
      "Hôm nay mới xử lý xong tìm kiếm tiếng Việt không dấu bằng normalize('NFD') kết hợp tách ký tự dấu tổ hợp. Gõ 'giao dien' vẫn tìm ra bài viết có chữ 'giao diện' và tô sáng đúng vị trí rất mượt.",
    likes: 19,
    liked: false,
  },
  {
    id: 12,
    author: "Trần Hoàng Phúc",
    time: "Hôm nay · 13:50",
    topic: "Chia sẻ",
    content:
      "Bị trắng trang khi deploy Vite lên GitHub Pages? Nhớ kiểm tra lại thuộc tính base trong vite.config.js nhé.",
    likes: 6,
    liked: false,
  },
  {
    id: 11,
    author: "Võ Gia Huy",
    time: "Hôm nay · 13:45",
    topic: "Chia sẻ",
    content:
      "Cùng xây dựng Letters Social Mini với tìm kiếm nhanh, lọc chủ đề và bố cục thật gọn gàng!",
    likes: 5,
    liked: false,
  },
  {
    id: 10,
    author: "Lý Thanh Trúc",
    time: "Hôm nay · 12:30",
    topic: "Giao diện",
    content:
      "Khoảng trắng (whitespace) quan trọng không kém nội dung. Thẻ bài viết có padding vừa đủ giúp mắt phân biệt từng khối thông tin rõ ràng.",
    likes: 12,
    liked: false,
  },
  {
    id: 9,
    author: "Phạm Thu Hà",
    time: "Hôm nay · 11:20",
    topic: "React",
    content:
      "State thay đổi, giao diện cập nhật. Luồng dữ liệu một chiều từ App xuống NewsFeed giúp tránh lỗi đồng bộ.",
    likes: 9,
    liked: false,
  },
  {
    id: 8,
    author: "Huỳnh Đức Thịnh",
    time: "Hôm nay · 10:40",
    topic: "JavaScript",
    content:
      "Luôn ưu tiên các phương thức bất biến như map và filter khi cập nhật mảng trong React state thay vì chỉnh sửa trực tiếp bằng push hay splice.",
    likes: 15,
    liked: false,
  },
  {
    id: 7,
    author: "Lê Hoài Nam",
    time: "Hôm nay · 10:00",
    topic: "React",
    content:
      "Props giúp tái sử dụng giao diện hiệu quả chỉ với một component PostCard duy nhất.",
    likes: 4,
    liked: false,
  },
  {
    id: 6,
    author: "Trần Quốc Bảo",
    time: "Hôm nay · 09:15",
    topic: "React",
    content:
      "Mình vừa tạo Component đầu tiên và gom toàn bộ icon SVG về một nơi để giữ nét vẽ và kích thước đồng bộ trên toàn trang.",
    likes: 7,
    liked: false,
  },
  {
    id: 5,
    author: "Nguyễn Minh Anh",
    time: "Hôm nay · 08:30",
    topic: "React",
    content:
      "Hôm nay bắt đầu học React! Chia trang web thành từng component giúp việc chỉnh sửa nhẹ nhàng hơn nhiều.",
    likes: 6,
    liked: false,
  },
  {
    id: 4,
    author: "Đỗ Khánh Linh",
    time: "Hôm qua · 21:15",
    topic: "Giao diện",
    content:
      "Giữ bảng màu trung tính với độ tương phản rõ ràng giữa chữ và nền giúp giao diện trông chỉn chu, hiện đại mà không cần phối nhiều màu sặc sỡ.",
    likes: 17,
    liked: false,
  },
  {
    id: 3,
    author: "Phan Gia Bảo",
    time: "Hôm qua · 19:50",
    topic: "JavaScript",
    content:
      "Dùng id duy nhất làm key thay cho index của mảng giúp React giữ đúng trạng thái khi lọc danh sách.",
    likes: 10,
    liked: false,
  },
  {
    id: 2,
    author: "Ngô Quỳnh Như",
    time: "Hôm qua · 16:20",
    topic: "Chia sẻ",
    content:
      "Mỗi khi hoàn thiện một trang web, mình thường kiểm tra lại căn lề, kích thước chữ và trạng thái trống (empty state) trước khi nộp bài.",
    likes: 13,
    liked: false,
  },
  {
    id: 1,
    author: "Trương Minh Quân",
    time: "2 ngày trước · 20:05",
    topic: "Học tập",
    content:
      "Kiểm tra console sạch cảnh báo và chạy lint trước khi build giúp dự án lớp Ứng dụng Web ổn định hơn.",
    likes: 8,
    liked: false,
  },
];
