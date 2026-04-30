import Link from "next/link";

export default function LogoutPage() {
  return (
    <div className="login-page">
      {/* Decorative circles */}
      <div
        className="deco-circle"
        style={{ width: 500, height: 500, top: -100, right: -100, opacity: 0.4 }}
      />
      <div
        className="deco-circle"
        style={{ width: 300, height: 300, bottom: -60, left: -60, opacity: 0.25 }}
      />

      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="logo-icon">R</div>
          <span className="logo-text">Rec App</span>
        </div>

        <h2 className="login-title">Welcome back</h2>
        <p className="login-subtitle">Sign in to your recruitment dashboard</p>

        {/* Login Form — uses standard HTML action for Next.js server action or custom handler */}
        <div>
          <div className="login-field">
            <label>Email</label>
            <input
              type="email"
              className="login-input"
              placeholder="admin@recapp.com"
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              className="login-input"
              placeholder="••••••••"
            />
          </div>

          <Link href="/dashboard">
            <button className="login-btn" style={{ marginTop: 16 }}>
              Sign In →
            </button>
          </Link>
        </div>

        <p
          style={{
            marginTop: 20,
            textAlign: "center",
            fontSize: 12,
            color: "rgba(125,160,202,0.5)",
          }}
        >
          Recruitment Intelligence Platform · v1.0
        </p>
      </div>
    </div>
  );
}
