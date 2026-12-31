import { Link } from "react-router-dom";

const LEARNED_TOPICS = [
  "Component",
  "Props & State",
  "Form & Validation",
  "Conditional Rendering",
  "useEffect & Cleanup",
  "useMemo & useRef",
  "REST API (GET/POST)",
  "Mapbox GL & Geocoder",
  "React Router (SPA)",
  "localStorage",
];

function AboutPage() {
  return (
    <main className="page-container">
      <section className="page-card" aria-label="Giới thiệu ứng dụng">
        <div className="page-header-row">
          <div>
            <h2>Giới thiệu Letters Social Mini 5.0</h2>
            <p className="page-subtitle">
              Dự án thực hành môn Ứng dụng Web bằng React + Vite.
            </p>
          </div>
          <Link to="/" className="page-secondary-link">
            ← Về bảng tin
          </Link>
        </div>

        <p className="page-body-text">
          Letters Social Mini là ứng dụng mạng xã hội mini dạng SPA (Single Page
          Application) cho phép sinh viên chia sẻ ghi chú học tập, lọc theo chủ
          đề, tìm kiếm tiếng Việt không dấu, gắn vị trí bằng bản đồ Mapbox và
          điều hướng mượt mà qua nhiều trang mà không mất trạng thái React.
        </p>

        <div className="sidebar-divider" />

        <div className="page-section-block">
          <h3>Kiến thức đã áp dụng</h3>
          <div className="keyword-cloud">
            {LEARNED_TOPICS.map((item) => (
              <span key={item} className="about-tag">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="page-section-block">
          <h3>Các tuyến trang (Routes)</h3>
          <ul className="page-list">
            <li>
              <code>/</code> — Bảng tin chính, tìm kiếm, lọc chủ đề, tổng quan và đồng bộ API.
            </li>
            <li>
              <code>/create</code> — Trang tạo bài viết mới kèm đính kèm vị trí.
            </li>
            <li>
              <code>/map</code> — Bản đồ cộng đồng Mapbox + tìm kiếm địa điểm Geocoder.
            </li>
            <li>
              <code>/profile</code> — Hồ sơ người dùng đang đăng nhập &amp; thông tin nhà phát triển.
            </li>
            <li>
              <code>/about</code> — Tổng quan dự án và các kỹ thuật đã học.
            </li>
            <li>
              <code>/help</code> — Hướng dẫn sử dụng và câu hỏi thường gặp.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
