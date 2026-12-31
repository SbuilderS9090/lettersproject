import { useEffect, useRef, useState } from "react";
import * as mapboxgl from "mapbox-gl/esm";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";
import { MapPinIcon } from "./Icons";

const DEFAULT_CENTER = [106.7009, 10.7769]; // [longitude, latitude] - TP.HCM

function MapView({ onLocationChange }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const [mapError, setMapError] = useState("");
  const token = import.meta.env.VITE_MAPBOX_TOKEN?.trim() || "";

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!token || !containerRef.current) return undefined;

    let map;
    let marker;
    let geocoder;

    function handleMapClick(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat, placeName: "" });
    }

    function handleGeocoderResult(event) {
      const center = event.result?.center;
      if (!Array.isArray(center) || center.length < 2) return;
      const [lng, lat] = center;
      const placeName = event.result?.place_name || "";
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat, placeName });
    }

    function handleMapError(event) {
      const message =
        event?.error?.message || "Không thể tải bản đồ. Kiểm tra lại VITE_MAPBOX_TOKEN.";
      setMapError(message);
    }

    try {
      map = new mapboxgl.Map({
        accessToken: token,
        container: containerRef.current,
        style: "mapbox://styles/mapbox/dark-v11",
        center: DEFAULT_CENTER,
        zoom: 11,
      });
      mapRef.current = map;
      map.addControl(new mapboxgl.NavigationControl(), "top-right");

      marker = new mapboxgl.Marker({ color: "#5865f2" })
        .setLngLat(DEFAULT_CENTER)
        .addTo(map);
      markerRef.current = marker;

      geocoder = new MapboxGeocoder({
        accessToken: token,
        mapboxgl,
        marker: false,
        placeholder: "Tìm địa điểm...",
      });
      map.addControl(geocoder, "top-left");

      map.on("click", handleMapClick);
      map.on("error", handleMapError);
      geocoder.on("result", handleGeocoderResult);
    } catch (err) {
      const message = err.message || "Không thể khởi tạo bản đồ Mapbox.";
      queueMicrotask(() => setMapError(message));
      return undefined;
    }

    return () => {
      geocoder?.off("result", handleGeocoderResult);
      map?.off("click", handleMapClick);
      map?.off("error", handleMapError);
      marker?.remove();
      map?.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token]);

  if (!token) {
    return (
      <div className="map-missing-token" role="alert">
        <span className="map-missing-icon" aria-hidden="true">
          <MapPinIcon size={20} />
        </span>
        <div>
          <strong>Chưa cấu hình VITE_MAPBOX_TOKEN</strong>
          <p>
            Hãy tạo file <code>.env.local</code> ở thư mục gốc dự án với nội dung{" "}
            <code>VITE_MAPBOX_TOKEN=pk.TOKEN_PUBLIC_CUA_BAN</code> (xem{" "}
            <code>.env.example</code>) rồi khởi động lại <code>npm run dev</code>.
          </p>
        </div>
      </div>
    );
  }

  if (mapError) {
    return (
      <div className="map-missing-token" role="alert">
        <span className="map-missing-icon" aria-hidden="true">
          <MapPinIcon size={20} />
        </span>
        <div>
          <strong>Không tải được bản đồ</strong>
          <p>{mapError}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="map-container"
      aria-label="Bản đồ chọn vị trí"
    />
  );
}

export default MapView;
