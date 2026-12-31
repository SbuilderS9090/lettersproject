import { Link } from "react-router-dom";

function HelpPage() {
  return (
    <main className="page-container">
      <section className="page-card" aria-label="Trợ giúp và câu hỏi thường gặp">
        <div className="page-header-row">
          <div>
            <h2>Trợ giúp &amp; Hướng dẫn sử dụng</h2>
            <p className="page-subtitle">
              Một số thao tác nhanh và lưu ý quan trọng khi dùng Letters Social Mini 5.0.
            </p>
          </div>
          <Link to="/" className="page-secondary-link">
            ← Về bảng tin
          </Link>
        </div>

        <div className="help-list">
          <div className="help-item">
            <h3>1. Tìm kiếm tiếng Việt không dấu</h3>
            <p>
              Ô tìm kiếm ở <Link to="/">Trang chủ</Link> hỗ trợ tìm theo tên tác
              giả, nội dung hoặc chủ đề ngay cả khi bạn gõ không dấu (ví dụ gõ{" "}
              <code>giao dien</code> vẫn khớp <code>giao diện</code>).
            </p>
          </div>

          <div className="help-item">
            <h3>2. Gắn vị trí từ Bản đồ vào bài đăng</h3>
            <p>
              Mở trang <Link to="/map">Bản đồ</Link>, nhấn vào một điểm hoặc tìm
              địa điểm qua Geocoder, sau đó chọn{" "}
              <strong>Sử dụng vị trí này cho bài đăng</strong>. Ứng dụng sẽ chuyển
              sang <Link to="/create">Đăng bài</Link> và giữ sẵn tọa độ đã chọn.
            </p>
          </div>

          <div className="help-item">
            <h3>3. Đăng nhập &amp; chuyển nhanh tài khoản</h3>
            <p>
              Bạn có thể đăng nhập bằng form (mật khẩu tài khoản mẫu là{" "}
              <code>123456</code>), đăng ký tài khoản mới, hoặc chọn nhanh 1 trong
              15 tài khoản thành viên ở cột phải Trang chủ.
            </p>
          </div>

          <div className="help-item">
            <h3>4. Vì sao Refresh trang vẫn cần lưu cục bộ khi chưa có Database?</h3>
            <p>
              JSONPlaceholder chỉ là REST API giả lập nên thao tác{" "}
              <code>POST</code> không lưu dữ liệu vĩnh viễn trên máy chủ. Nếu
              không có Database thật hoặc <code>localStorage</code> ở trình duyệt,
              tải lại toàn bộ trang (F5) sẽ làm mất các bài viết mới đăng và trạng
              thái thích tạm thời trong React State.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HelpPage;
