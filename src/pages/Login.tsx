
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import { loginUser } from "../services/userServices";
import "../components/auth/Auth.css";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await loginUser({
        username,
        password,
      });

      localStorage.setItem("accessToken", response.token);

      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      setError("Invalid username or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Sign in to your IcyTales account and enjoy your favourite treats."
      footerText="Don't have an account?"
      footerLinkText="Sign Up"
      footerLink="/signup"
    >
      <form className="login-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Username"
          type="text"
          name="username"
          placeholder="Enter your username"
          value={username}
          onChange={setUsername}
        />

        <AuthInput
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={password}
          onChange={setPassword}
        />

        <div className="login-options">
          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="auth-submit-button"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
