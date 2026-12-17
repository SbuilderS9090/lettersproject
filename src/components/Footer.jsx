import { ArrowUpIcon } from "./Icons";

function Footer() {
  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© 2026 Letters Social Mini · Lớp Ứng dụng Web</span>
        <button
          type="button"
          className="scroll-top-btn"
          onClick={handleScrollTop}
          aria-label="Cuộn lên đầu trang"
        >
          <ArrowUpIcon size={13} />
          <span>Đầu trang</span>
        </button>
      </div>
    </footer>
  );
}

export default Footer;
