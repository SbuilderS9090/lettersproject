import { NavLink } from "react-router-dom";
import { MapPinIcon } from "./Icons";

const NAV_ITEMS = [
  { to: "/", label: "Trang chủ", end: true },
  { to: "/create", label: "Đăng bài" },
  { to: "/map", label: "Bản đồ" },
  { to: "/profile", label: "Hồ sơ" },
  { to: "/about", label: "Giới thiệu" },
  { to: "/help", label: "Trợ giúp" },
];

function Navigation({ hasAttachedLocation = false }) {
  return (
    <nav className="nav" aria-label="Điều hướng chính">
      <div className="nav-inner">
        {NAV_ITEMS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `nav-link${isActive ? " active" : ""}`
            }
          >
            <span>{label}</span>
            {to === "/create" && hasAttachedLocation && (
              <span
                className="nav-pin-dot"
                title="Đang có vị trí đính kèm từ Bản đồ"
                aria-label="có vị trí đính kèm"
              >
                <MapPinIcon size={12} />
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navigation;
