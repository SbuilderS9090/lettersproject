import { useEffect, useState } from "react";
import { EyeIcon, EyeOffIcon, LogInIcon, UserIcon, XIcon } from "./Icons";
import { DEMO_USERS } from "../utils/auth";

function AuthModal({ initialMode = "login", onClose, onLogin, onRegister }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
  }

  function handleFillDemo(demoUser) {
    setMode("login");
    setEmail(demoUser.email);
    setPassword(demoUser.password);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result =
      mode === "login"
        ? onLogin({ email, password })
        : onRegister({ name, email, password, confirmPassword });

    if (result && !result.ok) {
      setError(result.error);
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <div className="auth-modal-header">
          <div className="auth-modal-title-group">
            <span className="auth-modal-icon" aria-hidden="true">
              <UserIcon size={16} />
            </span>
            <div>
              <h2 id="auth-modal-title">
                {mode === "login" ? "Đăng nhập tài khoản" : "Tạo tài khoản mới"}
              </h2>
              <p>Letters Social Mini · Lớp Ứng dụng Web</p>
            </div>
          </div>

          <button
            type="button"
            className="composer-close-btn"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
          >
            <XIcon size={16} />
          </button>
        </div>

        <div className="auth-tabs" role="tablist" aria-label="Chế độ tài khoản">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={`auth-tab${mode === "login" ? " is-active" : ""}`}
            onClick={() => switchMode("login")}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            className={`auth-tab${mode === "register" ? " is-active" : ""}`}
            onClick={() => switchMode("register")}
          >
            Đăng ký
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="composer-field">
              <label htmlFor="auth-name">Họ và tên</label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (error) setError("");
                }}
                placeholder="Ví dụ: Nguyễn Văn An"
                maxLength={50}
              />
            </div>
          )}

          <div className="composer-field">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError("");
              }}
              placeholder="tenban@class.edu.vn"
            />
          </div>

          <div className="composer-field">
            <label htmlFor="auth-password">Mật khẩu</label>
            <div className="password-input-wrap">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError("");
                }}
                placeholder={
                  mode === "login" ? "Nhập mật khẩu" : "Tối thiểu 6 ký tự"
                }
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              >
                {showPassword ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
              </button>
            </div>
          </div>

          {mode === "register" && (
            <div className="composer-field">
              <label htmlFor="auth-confirm-password">Xác nhận mật khẩu</label>
              <input
                id="auth-confirm-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  if (error) setError("");
                }}
                placeholder="Nhập lại mật khẩu"
              />
            </div>
          )}

          {error && (
            <p className="composer-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="auth-submit-btn">
            <LogInIcon size={15} />
            <span>{mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}</span>
          </button>
        </form>

        {mode === "login" && (
          <div className="auth-demo-box">
            <span className="auth-demo-label">Tài khoản dùng thử nhanh:</span>
            <div className="auth-demo-actions">
              {DEMO_USERS.map((demoUser) => (
                <button
                  key={demoUser.id}
                  type="button"
                  className="auth-demo-btn"
                  onClick={() => handleFillDemo(demoUser)}
                >
                  {demoUser.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthModal;
