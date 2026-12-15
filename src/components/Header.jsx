import { MailIcon } from "./Icons";

function Header() {
  return (
    <header className="header">
      <h1 className="header-title">
        <MailIcon size={20} />
        <span>Letters Social Mini</span>
      </h1>
      <p>Bảng tin lớp Ứng dụng Web</p>
    </header>
  );
}
export default Header;
