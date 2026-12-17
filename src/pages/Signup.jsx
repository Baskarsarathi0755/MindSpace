
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: name
      });

      navigate("/");
    } catch (error) {
      setError(error.message);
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
            YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            A new chapter,
            <br />
            <span>a better you.</span>
          </h1>

          <p>
            Build meaningful habits, organize your thoughts,
            and make every day a little more intentional.
          </p>

        </div>

        <div className="auth-editorial-footer">
          <span>✦</span>
          <p>Start small. Stay consistent. Keep growing.</p>
        </div>

        <div className="auth-decoration auth-decoration-one" />
        <div className="auth-decoration auth-decoration-two" />

      </section>

      {/* Right Signup Section */}
      <section className="auth-form-section">

        <div className="auth-form-container">

          <span className="auth-form-eyebrow">
            CREATE YOUR SPACE
          </span>

          <h2>Let's get started.</h2>

          <p className="auth-form-description">
            Create your account and begin your journey.
          </p>

          <form onSubmit={handleSignup}>

            <div className="auth-field">
              <label htmlFor="signup-name">Your name</label>

              <input
                id="signup-name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="signup-email">Email address</label>

              <input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>

              <input
                id="signup-password"
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="signup-confirm-password">
                Confirm password
              </label>

              <input
                id="signup-confirm-password"
                type="password"
                placeholder="Enter your password again"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="auth-form-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="auth-switch-text">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>

          <Link to="/" className="auth-back-link">
            ← Back to MindSpace
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Signup;
