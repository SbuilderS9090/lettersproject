import { Link, useNavigate } from "react-router-dom";
import CreatePostBox from "../components/CreatePostBox";
import { MapPinIcon } from "../components/Icons";

function CreatePostPage({
  topics,
  currentUser,
  onCreatePost,
  onOpenAuth,
  submitting,
  submitError,
  attachedLocation,
  onClearLocation,
}) {
  const navigate = useNavigate();

  return (
    <main className="page-container">
      <section className="page-card" aria-label="Trang đăng bài mới">
        <div className="page-header-row">
          <div>
            <h2>Đăng bài viết mới</h2>
            <p className="page-subtitle">
              Bài đăng hợp lệ sẽ gửi qua REST API (mô phỏng) và đưa về đầu bảng tin.
            </p>
          </div>
          <Link to="/" className="page-secondary-link">
            ← Về bảng tin
          </Link>
        </div>

        <div className="location-status-banner">
          <span className="location-status-text">
            <MapPinIcon size={14} />
            <span>
              {attachedLocation
                ? `Đã gắn vị trí từ /map: ${attachedLocation.lat.toFixed(5)}, ${attachedLocation.lng.toFixed(5)}${attachedLocation.placeName ? ` · ${attachedLocation.placeName}` : ""}`
                : "Chưa có vị trí đính kèm cho bài viết mới."}
            </span>
          </span>
          <Link to="/map" className="location-status-link">
            {attachedLocation ? "Đổi vị trí" : "Chọn trên Bản đồ"}
          </Link>
        </div>

        <CreatePostBox
          topics={topics}
          currentUser={currentUser}
          onCreatePost={onCreatePost}
          onCancel={() => navigate("/")}
          onOpenAuth={onOpenAuth}
          submitting={submitting}
          submitError={submitError}
          attachedLocation={attachedLocation}
          onClearLocation={onClearLocation}
        />
      </section>
    </main>
  );
}

export default CreatePostPage;
