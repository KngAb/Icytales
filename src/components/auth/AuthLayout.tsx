
import { Link } from "react-router-dom";
import "./Auth.css";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerText: string;
  footerLinkText: string;
  footerLink: string;
}

const AuthLayout = ({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLink,
}: AuthLayoutProps) => {
  return (
    <main className="auth-page">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <div className="auth-container">
        <Link to="/" className="auth-logo">
          Icy<span>Tales</span>
        </Link>

        <div className="auth-card">
          <div className="auth-heading">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>

          {children}

          <div className="auth-footer">
            <p>
              {footerText}{" "}
              <Link to={footerLink}>
                {footerLinkText}
              </Link>
            </p>
          </div>
        </div>

        <p className="auth-bottom-text">
          Made with love, served with happiness.
        </p>
      </div>
    </main>
  );
};

export default AuthLayout;
