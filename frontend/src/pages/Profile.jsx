import { User, Mail, Sun, Moon, LogOut } from "lucide-react";
import { useThemeStore } from "../store/theme.store";
import useAuthStore from "../store/auth.store";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Profile = () => {
  const { theme, toggleTheme } = useThemeStore();
  const { logout, user } = useAuthStore();

  const navigate = useNavigate();

  const isDark = theme === "dark";

  // Get Initials
  const getInitials = (fullname = "") => {
    if (!fullname.trim()) return "";

    const words = fullname.trim().split(/\s+/);
    const first = words[0][0];
    const last = words.length > 1 ? words[words.length - 1][0] : "";

    return (first + last).toUpperCase();
  };

  // Generate Username
  const generateUsername = (fullname = "") => {
    if (!fullname.trim()) return "";

    const words = fullname.trim().toLowerCase().split(/\s+/);
    const first = words[0];
    const last = words.length > 1 ? words[words.length - 1] : "";

    return first + last;
  };

  // Log username when user loads
  useEffect(() => {
    if (user?.fullname) {
      // console.log("Username:", generateUsername(user.fullname));
      generateUsername(user.fullname);
    }
  }, [user]);

  // Logout Handler
  const handleLogout = async () => {
    if (!user) {
      toast.error("You are not logged in");
      return;
    }

    try {
      await logout();

      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);

      const message =
        error.response?.data?.message || "Something went wrong. Try again.";

      toast.error(message);
    }
  };

  // Prevent crash while loading user
  if (!user) {
    return <div style={{ padding: "24px" }}>Loading...</div>;
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px",
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ margin: 0 }}>Profile</h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "6px" }}>
          Manage your account and preferences
        </p>
      </div>

      {/* GRID */}
      <div className="profile-grid">
        {/* LEFT CARD */}
        <div className="card">
          <h3>Account Information</h3>

          {/* USER INFO */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "20px",
            }}
          >
            <div className="avatar">
              {getInitials(user?.fullname || "") || "?"}
            </div>

            <div>
              <h2 style={{ margin: 0 }}>{user?.fullname}</h2>
              <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                @{generateUsername(user?.fullname)}
              </p>
            </div>
          </div>

          {/* INPUT CARDS */}
          <div className="info-box">
            <div className="icon">
              <User size={18} />
            </div>
            <div>
              <p className="label">Full Name</p>
              <p className="value">{user?.fullname}</p>
            </div>
          </div>

          <div className="info-box">
            <div className="icon">
              <Mail size={18} />
            </div>
            <div>
              <p className="label">Email</p>
              <p className="value">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-section">
          {/* PREFERENCES */}
          <div className="card">
            <h3>Preferences</h3>

            <div className="pref-row">
              <div
                style={{ display: "flex", gap: "12px", alignItems: "center" }}
              >
                <div className="icon">
                  {isDark ? <Moon size={18} /> : <Sun size={18} />}
                </div>

                <div>
                  <p className="value">Dark Mode</p>
                  <p className="label">{isDark ? "Enabled" : "Disabled"}</p>
                </div>
              </div>

              {/* TOGGLE */}
              <div
                onClick={toggleTheme}
                className={`toggle ${isDark ? "active" : ""}`}
              >
                <div className="circle" />
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="card">
            <h3>Usage Stats</h3>

            <div className="stat">
              <span>Posts Generated</span>
              <b>50</b>
            </div>

            <div className="stat">
              <span>Saved Posts</span>
              <b>3</b>
            </div>

            <div className="stat">
              <span>AI Tokens Used</span>
              <b>2847</b>
            </div>
          </div>

          {/* LOGOUT */}
          <button className="logout" onClick={handleLogout}>
            <LogOut size={16} className="logout-icon" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .profile-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
        }

        .card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 20px;
        }

        .avatar {
          width: 70px;
          height: 70px;
          background: var(--primary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 20px;
        }

        .info-box {
          display: flex;
          gap: 12px;
          align-items: center;
          padding: 14px;
          border-radius: 12px;
          margin-top: 12px;
          background: rgba(251, 146, 60, 0.1);
        }

        .icon {
          background: rgba(251, 146, 60, 0.2);
          padding: 10px;
          border-radius: 10px;
          display: flex;
        }

        .label {
          margin: 0;
          font-size: 13px;
          color: var(--text-secondary);
        }

        .value {
          margin: 0;
          font-weight: 500;
        }

        .right-section {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .pref-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
        }

        .toggle {
          width: 42px;
          height: 22px;
          background: var(--border);
          border-radius: 20px;
          padding: 3px;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: 0.3s;
        }

        .toggle.active {
          background: var(--primary);
          justify-content: flex-end;
        }

        .circle {
          width: 16px;
          height: 16px;
          background: white;
          border-radius: 50%;
        }

        .stat {
          display: flex;
          justify-content: space-between;
          margin-top: 12px;
          color: var(--text-secondary);
        }

        .stat b {
          color: var(--text-primary);
        }

        .logout {
  margin-top: 10px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid rgba(255, 0, 0, 0.4);
  background: rgba(255, 0, 0, 0.05);
  color: #ff4d4f;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  font-weight: 500;
  transition: all 0.25s ease;
}

/* ICON */
.logout-icon {
  transition: transform 0.25s ease;
}

/* HOVER */
.logout:hover {
  background: #ff4d4f;
  color: white;
  border-color: #ff4d4f;
  box-shadow: 0 8px 20px rgba(255, 77, 79, 0.25);
}

/* ICON ANIMATION */
.logout:hover .logout-icon {
  transform: translateX(3px);
}

/* ACTIVE CLICK */
.logout:active {
  transform: scale(0.97);
}

/* DISABLED STATE (optional but recommended) */
.logout:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: none;
}
        @media (max-width: 900px) {
          .profile-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;
