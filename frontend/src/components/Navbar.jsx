import { Link, useLocation, useNavigate } from "react-router-dom";
import { Moon, Sun, Sparkles, Menu, X } from "lucide-react";
import { useThemeStore } from "../store/theme.store";
import { useState } from "react";
import useAuthStore from "../store/auth.store";

const Navbar = () => {
  const { theme, toggleTheme } = useThemeStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const { user } = useAuthStore();
  const getInitials = (fullname = "") => {
    if (!fullname.trim()) return "";

    const words = fullname.trim().split(/\s+/);
    const first = words[0][0];
    const last = words.length > 1 ? words[words.length - 1][0] : "";

    return (first + last).toUpperCase();
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Create", path: "/create" },
    { name: "Saved", path: "/saved" },
  ];

  return (
    <nav
      style={{
        background: "var(--card)",
        borderBottom: "1px solid var(--border)",
        padding: "12px 24px",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          onClick={() => navigate("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              background: "var(--primary)",
              padding: "10px",
              borderRadius: "50%",
              display: "flex",
            }}
          >
            <Sparkles color="#fff" size={18} />
          </div>

          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "600" }}>
            AI Content Studio
          </h2>
        </div>

        <div
          className="nav-links"
          style={{
            display: "flex",
            gap: "28px",
          }}
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                style={{
                  textDecoration: "none",
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-secondary)",
                  fontWeight: isActive ? "600" : "500",
                  transition: "0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.color = "var(--text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.color = isActive
                    ? "var(--text-primary)"
                    : "var(--text-secondary)")
                }
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* THEME TOGGLE */}
          <button
            onClick={toggleTheme}
            style={{
              background: "transparent",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              padding: "6px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              transition: "0.2s",
              color: "var(--text-primary)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--primary)";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* 👤 AVATAR → PROFILE */}
          <div
            onClick={() => navigate("/profile")}
            style={{
              background: "var(--primary)",
              color: "#fff",
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {getInitials(user?.fullname || "") || "?"}
          </div>

          {/* 📱 MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="menu-btn"
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "var(--text-primary)",
            }}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* 📱 MOBILE MENU */}
      {isOpen && (
        <div
          style={{
            marginTop: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              style={{
                textDecoration: "none",
                color: "var(--text-primary)",
                fontWeight: "500",
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}

      {/* 📱 RESPONSIVE RULES */}
      <style>
        {`
          @media (max-width: 768px) {
            .nav-links {
              display: none !important;
            }
            .menu-btn {
              display: block !important;
            }
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
