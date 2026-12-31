import { useNavigate } from "react-router-dom";
import MapView from "../components/MapView";
import { MapPinIcon } from "../components/Icons";

function MapPage({
  selectedLocation,
  attachedLocation,
  onLocationChange,
  onAttachLocation,
}) {
  const navigate = useNavigate();

  function handleUseForPost() {
    if (!selectedLocation) return;
    onAttachLocation(selectedLocation);
    navigate("/create");
  }

  return (
    <main className="page-container page-container-wide">
      <section className="map-panel" aria-label="Bản đồ cộng đồng">
        <div className="page-header-row">
          <div>
            <h2>
              <MapPinIcon size={17} />
              <span>Bản đồ cộng đồng Letters Social Mini</span>
            </h2>
            <p className="page-subtitle">
              Click lên bản đồ hoặc dùng thanh tìm kiếm địa điểm để ghim vị trí bài viết.
            </p>
          </div>
          {attachedLocation && (
            <span className="api-source-badge">
              Đang gắn: {attachedLocation.lat.toFixed(4)},{" "}
              {attachedLocation.lng.toFixed(4)}
            </span>
          )}
        </div>

        <MapView onLocationChange={onLocationChange} />

        <div className="map-footer">
          {selectedLocation ? (
            <p className="map-coords">
              Đã chọn:{" "}
              <strong>
                {selectedLocation.lat.toFixed(5)},{" "}
                {selectedLocation.lng.toFixed(5)}
              </strong>
              {selectedLocation.placeName
                ? ` · ${selectedLocation.placeName}`
                : ""}
            </p>
          ) : (
            <p className="map-coords">
              Nhấn vào bản đồ hoặc tìm địa điểm để chọn vị trí.
            </p>
          )}

          {selectedLocation && (
            <button
              type="button"
              className="map-attach-btn"
              onClick={handleUseForPost}
            >
              <MapPinIcon size={14} />
              <span>Sử dụng vị trí này cho bài đăng</span>
            </button>
          )}
        </div>
      </section>
    </main>
  );
}

export default MapPage;
