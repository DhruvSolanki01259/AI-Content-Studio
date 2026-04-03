import { Sparkles } from "lucide-react";

const AuthCard = ({ title, subtitle, children, footer }) => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* LOGO */}
        <div className="logo">
          <Sparkles size={20} color="#fff" />
        </div>

        {/* HEADER */}
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>

        {/* CONTENT */}
        {children}

        {/* FOOTER */}
        <div className="footer">{footer}</div>
      </div>

      {/* STYLES */}
      <style>{`
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .auth-card {
          width: 100%;
          max-width: 400px;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 28px;
          text-align: center;
          backdrop-filter: blur(10px);
        }

        .logo {
          width: 50px;
          height: 50px;
          background: var(--primary);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        h1 {
          margin: 0;
          font-size: 24px;
        }

        .subtitle {
          color: var(--text-secondary);
          margin: 6px 0 20px;
          font-size: 14px;
        }

        .footer {
          margin-top: 18px;
          font-size: 14px;
          color: var(--text-secondary);
        }

        .footer a {
          color: var(--primary);
          font-weight: 500;
          text-decoration: none;
        }

        .footer a:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .auth-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default AuthCard;
