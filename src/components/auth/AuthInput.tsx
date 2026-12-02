
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./Auth.css";

interface AuthInputProps {
  label: string;
  type: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

const AuthInput = ({
  label,
  type,
  name,
  placeholder,
  value,
  onChange,
  required = true,
}: AuthInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="auth-input-group">
      <label htmlFor={name}>{label}</label>

      <div className="auth-input-wrapper">
        <input
          id={name}
          name={name}
          type={
            isPassword && showPassword
              ? "text"
              : type
          }
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        />

        {isPassword && (
          <button
            type="button"
            className="auth-password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthInput;
