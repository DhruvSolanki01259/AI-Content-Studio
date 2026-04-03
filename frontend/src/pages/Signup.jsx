import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import AuthStyles from "../components/AuthStyles";
import toast from "react-hot-toast";
import useAuthStore from "../store/auth.store";
import { Loader } from "lucide-react";

const Signup = () => {
  const { signup, error, clearError, isLoading } = useAuthStore();

  const [fullname, setFullname] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!fullname.trim() || !email.trim() || !password.trim()) {
      toast.error("Please fill all required fields.");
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
      const result = await signup({ fullname, email, password });

      toast.success(result?.message || "User created successfully.");
      navigate("/");
    } catch (error) {
      console.error("Signup error:", error);

      const message =
        error.response?.data?.message || "Something went wrong. Try again.";

      toast.error(message);
    }
  };

  useEffect(() => {
    clearError();
  }, [clearError]);

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start generating amazing content today"
      footer={
        <>
          Already have an account? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <form className="form" onSubmit={handleSignup}>
        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullname"
            placeholder="John Doe"
            onChange={(e) => {
              setFullname(e.target.value);
              clearError();
            }}
            value={fullname}
          />
        </div>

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
            value={email}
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
            value={password}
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
          <button className="btn">Sign Up</button>
        )}
      </form>

      <AuthStyles />
    </AuthCard>
  );
};

export default Signup;
