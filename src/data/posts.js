export const POST_TOPICS = ["Tất cả", "React", "Giao diện", "JavaScript", "Chia sẻ"];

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
    id: 16,
    author: "Võ Gia Huy",
    time: "Hôm nay · 8:30",
    topic: "Chia sẻ",
    content:
      "Nhóm mình vừa hoàn thiện giao diện Letters Social Mini theo hướng tối giản. Ít màu nhưng đọc bài viết lâu không bị mỏi mắt.",
    likes: 11,
  },
  {
    id: 15,
    author: "Đặng Ngọc Lan",
    time: "Hôm nay · 15:55",
    topic: "React",
    content:
      "Khi lọc danh sách bài viết theo từ khóa, nên tách hàm lọc ra file riêng để code trong component gọn gàng và dễ bảo trì hơn.",
    likes: 16,
  },
  {
    id: 14,
    author: "Bùi Tuấn Kiệt",
    time: "Hôm nay · 15:10",
    topic: "Giao diện",
    content:
      "Mẹo nhỏ về CSS: tăng line-height lên khoảng 1.6 và giữ độ rộng cột đọc tầm 640px–680px sẽ giúp đoạn văn thoáng và dễ theo dõi hơn.",
    likes: 8,
  },
  {
    id: 13,
    author: "Nguyễn Thảo Vy",
    time: "Hôm nay · 14:25",
    topic: "JavaScript",
    content:
      "Hôm nay mới xử lý xong tìm kiếm tiếng Việt không dấu bằng normalize('NFD'). Gõ 'giao dien' vẫn tìm ra bài viết có chữ 'giao diện' rất mượt.",
    likes: 19,
  },
  {
    id: 12,
    author: "Trần Hoàng Phúc",
    time: "Hôm nay · 13:50",
    topic: "Chia sẻ",
    content:
      "Có bạn nào gặp lỗi trắng trang khi deploy Vite lên GitHub Pages không? Nhớ kiểm tra lại thuộc tính base trong vite.config.js nhé.",
    likes: 6,
  },
  {
    id: 11,
    author: "Võ Gia Huy",
    time: "Hôm nay · 13:45",
    topic: "Chia sẻ",
    content:
      "Cùng xây dựng Letters Social Mini! Mục tiêu tuần này là thêm chức năng tìm kiếm, lọc theo chủ đề và chỉnh chu lại bố cục.",
    likes: 5,
  },
  {
    id: 10,
    author: "Lý Thanh Trúc",
    time: "Hôm nay · 12:30",
    topic: "Giao diện",
    content:
      "Khoảng trắng (whitespace) quan trọng không kém nội dung. Thẻ bài viết có padding vừa đủ giúp mắt phân biệt từng khối thông tin rõ ràng.",
    likes: 12,
  },
  {
    id: 9,
    author: "Phạm Thu Hà",
    time: "Hôm nay · 11:20",
    topic: "React",
    content:
      "State thay đổi, giao diện cập nhật. Hiểu rõ luồng dữ liệu một chiều từ App xuống NewsFeed giúp tránh được nhiều lỗi đồng bộ trạng thái.",
    likes: 9,
  },
  {
    id: 8,
    author: "Huỳnh Đức Thịnh",
    time: "Hôm nay · 10:40",
    topic: "JavaScript",
    content:
      "Luôn ưu tiên các phương thức bất biến như map và filter khi cập nhật mảng trong React state thay vì chỉnh sửa trực tiếp bằng push hay splice.",
    likes: 15,
  },
  {
    id: 7,
    author: "Lê Hoài Nam",
    time: "Hôm nay · 10:00",
    topic: "React",
    content:
      "Props giúp tái sử dụng giao diện hiệu quả. Chỉ một component PostCard nhưng có thể hiển thị nhất quán hàng chục bài viết khác nhau.",
    likes: 4,
  },
  {
    id: 6,
    author: "Trần Quốc Bảo",
    time: "Hôm nay · 09:15",
    topic: "React",
    content:
      "Mình vừa tạo Component đầu tiên và gom toàn bộ icon SVG về một nơi để giữ nét vẽ và kích thước đồng bộ trên toàn trang.",
    likes: 7,
  },
  {
    id: 5,
    author: "Nguyễn Minh Anh",
    time: "Hôm nay · 08:30",
    topic: "React",
    content:
      "Hôm nay bắt đầu học React! Chia nhỏ trang web thành từng component độc lập giúp việc chỉnh sửa và mở rộng nhẹ nhàng hơn nhiều.",
    likes: 6,
  },
  {
    id: 4,
    author: "Đỗ Khánh Linh",
    time: "Hôm qua · 21:15",
    topic: "Giao diện",
    content:
      "Giữ bảng màu trung tính với độ tương phản rõ ràng giữa chữ và nền giúp giao diện trông chỉn chu, hiện đại mà không cần phối nhiều màu sặc sỡ.",
    likes: 17,
  },
  {
    id: 3,
    author: "Phan Gia Bảo",
    time: "Hôm qua · 19:50",
    topic: "JavaScript",
    content:
      "Dùng id duy nhất làm key thay cho index của mảng sẽ giúp React giữ đúng trạng thái khi danh sách bị lọc hoặc sắp xếp lại.",
    likes: 10,
  },
  {
    id: 2,
    author: "Ngô Quỳnh Như",
    time: "Hôm qua · 16:20",
    topic: "Chia sẻ",
    content:
      "Mỗi khi hoàn thiện một trang web, mình thường kiểm tra lại căn lề, kích thước chữ và trạng thái trống (empty state) trước khi nộp bài.",
    likes: 13,
  },
  {
    id: 1,
    author: "Trương Minh Quân",
    time: "2 ngày trước · 20:05",
    topic: "JavaScript",
    content:
      "Kiểm tra console sạch cảnh báo và chạy lint trước khi build là thói quen nhỏ nhưng giúp dự án lớp Ứng dụng Web ổn định hơn hẳn.",
    likes: 8,
  },
];
