import AuthStyles from "../components/AuthStyles";
import AuthCard from "../components/AuthCard";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import useAuthStore from "../store/auth.store";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";

const Login = () => {
  const { clearError, login, error, isLoading } = useAuthStore();

  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    try {
      const result = await login({ email, password });

      toast.success(result?.message || "Login successful");
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);

      const message = error.response?.data?.message || "Invalid credentials";

      toast.error(message);
    }
  };

  useEffect(() => {
    clearError();
  }, [clearError]);

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to continue to AI Content Studio"
      footer={
        <>
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </>
      }
    >
      <form className="form" onSubmit={handleLogin}>
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            onChange={(e) => {
              setEmail(e.target.value);
              clearError();
            }}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            onChange={(e) => {
              setPassword(e.target.value);
              clearError();
            }}
          />
        </div>

        {error && (
          <p className={`text-sm font-semibold text-red-500 mt-1`}>{error}</p>
        )}

        {isLoading ? (
          <button className="btn">
            <Loader className="w-6 h-6 animate-spin mx-auto" />
          </button>
        ) : (
          <button className="btn">Sign In</button>
        )}
      </form>

      <AuthStyles />
    </AuthCard>
  );
};

export default Login;
