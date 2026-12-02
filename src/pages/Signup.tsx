
import { useState } from "react";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import "../components/auth/Auth.css";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeToTerms) {
      setError("Please agree to the Terms and Conditions.");
      return;
    }

    console.log({
      fullName,
      email,
      password,
    });
  };

  return (
    <AuthLayout
      title="Create an Account"
      subtitle="Join IcyTales and make every moment a little sweeter."
      footerText="Already have an account?"
      footerLinkText="Login"
      footerLink="/login"
    >
      <form className="signup-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Username"
          type="text"
          name="username"
          placeholder="Enter your username"
          value={fullName}
          onChange={setFullName}
        />

        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          placeholder="Enter your email address"
          value={email}
          onChange={setEmail}
        />

        <AuthInput
          label="Password"
          type="password"
          name="password"
          placeholder="Create a password"
          value={password}
          onChange={setPassword}
        />

        <AuthInput
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={setConfirmPassword}
        />

        {error && (
          <p className="signup-error" role="alert">
            {error}
          </p>
        )}

        <label className="signup-terms">
          <input
            type="checkbox"
            checked={agreeToTerms}
            onChange={(e) => setAgreeToTerms(e.target.checked)}
          />

          <span>
            I agree to the Terms and Conditions and Privacy Policy.
          </span>
        </label>

        <button type="submit" className="auth-submit-button">
          Create Account
        </button>
      </form>
    </AuthLayout>
  );
};

export default Signup;
