
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigate("/");
    } catch (error) {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mindspace-auth-page">

      {/* Left Editorial Section */}
      <section className="auth-editorial">

        <Link to="/" className="auth-brand">
          <span className="auth-brand-mark">M</span>
          <span>MindSpace</span>
        </Link>

        <div className="auth-editorial-content">

          <span className="auth-eyebrow">
            A SPACE TO BECOME
          </span>

          <h1>
            Make space for
            <br />
            <span>your growth.</span>
          </h1>

          <p>
            Your thoughts, goals and dreams deserve
            a place of their own. Come back to yours.
          </p>

        </div>

        <div className="auth-editorial-footer">
          <span>✦</span>
          <p>A little progress every day adds up to big results.</p>
        </div>

        <div className="auth-decoration auth-decoration-one" />
        <div className="auth-decoration auth-decoration-two" />

      </section>

      {/* Right Login Section */}
      <section className="auth-form-section">

        <div className="auth-form-container">

          <span className="auth-form-eyebrow">
            WELCOME BACK
          </span>

          <h2>Good to see you again.</h2>

          <p className="auth-form-description">
            Sign in and continue where you left off.
          </p>

          <form onSubmit={handleLogin}>

            <div className="auth-field">
              <label htmlFor="login-email">Email address</label>

              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>

              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="auth-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="auth-form-divider">
            <span>NEW TO MINDSPACE?</span>
          </div>

          <p className="auth-switch-text">
            Don't have an account?
            <Link to="/signup"> Create one</Link>
          </p>

          <Link to="/" className="auth-back-link">
            ← Back to MindSpace
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Login;
