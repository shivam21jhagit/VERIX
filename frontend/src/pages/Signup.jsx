import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [f, setF] = useState({
    fullName: "",
    handle: "",
    email: "",
    password: "",
    role: "STUDENT",
    organization: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const { signup } = useAuth();
  const nav = useNavigate();

  const update = (field, value) => {
    setF((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Remove previous error while user is correcting input
    if (msg) setMsg("");
  };

  const validate = () => {
    const fullName = f.fullName.trim();
    const handle = f.handle.trim();
    const email = f.email.trim();
    const password = f.password;

    if (!fullName) {
      return "Please enter your full name.";
    }

    if (fullName.length < 2) {
      return "Full name must contain at least 2 characters.";
    }

    if (fullName.length > 60) {
      return "Full name cannot exceed 60 characters.";
    }

    if (!/^[A-Za-z][A-Za-z .'-]*$/.test(fullName)) {
      return "Full name contains invalid characters.";
    }

    if (!handle) {
      return "Please enter a handle.";
    }

    if (handle.length < 3) {
      return "Handle must contain at least 3 characters.";
    }

    if (handle.length > 20) {
      return "Handle cannot exceed 20 characters.";
    }

    if (!/^[a-zA-Z0-9_]+$/.test(handle)) {
      return "Handle can contain only letters, numbers and underscores.";
    }

    if (!email) {
      return "Please enter your email address.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email address.";
    }

    if (password.length < 8) {
      return "Password must contain at least 8 characters.";
    }

    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter.";
    }

    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter.";
    }

    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number.";
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      return "Password must contain at least one special character.";
    }

    return "";
  };

  const go = async (e) => {
    e.preventDefault();

    setMsg("");

    const validationError = validate();

    if (validationError) {
      setMsg(validationError);
      return;
    }

    try {
      setLoading(true);

      await signup({
        ...f,
        fullName: f.fullName.trim(),
        handle: f.handle.trim(),
        email: f.email.trim(),
      });

      nav("/dashboard");
    } catch (e) {
      const reason =
        e.response?.data?.message ||
        e.message ||
        "Unable to create your identity.";

      setMsg(reason);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth-card wide">
        <div className="brand">
          <span>◆</span> VERIX
        </div>

        <h1>Create your trusted identity</h1>

        <p>
          Join a network built around verifiable credentials and privacy.
        </p>

        <form className="form" onSubmit={go}>

          <label>
            Full name
            <input
              value={f.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="Shivam Jha"
              maxLength={60}
              required
            />
          </label>

          <div className="two">
            <label>
              Handle
              <input
                placeholder="shivam"
                value={f.handle}
                onChange={(e) =>
                  update(
                    "handle",
                    e.target.value.toLowerCase()
                  )
                }
                maxLength={20}
                required
              />
            </label>

            <label>
              Role
              <select
                value={f.role}
                onChange={(e) =>
                  update("role", e.target.value)
                }
              >
                <option>STUDENT</option>
                <option>ISSUER</option>
                <option>VERIFIER</option>
              </select>
            </label>
          </div>

          <label>
            Email
            <input
              type="email"
              value={f.email}
              onChange={(e) =>
                update("email", e.target.value)
              }
              placeholder="you@example.com"
              maxLength={120}
              required
            />
          </label>

          {f.role !== "STUDENT" && (
            <label>
              Organization
              <input
                value={f.organization}
                onChange={(e) =>
                  update("organization", e.target.value)
                }
                placeholder="University / Company"
              />
            </label>
          )}

          <label>
            Password
            <input
              type="password"
              value={f.password}
              onChange={(e) =>
                update("password", e.target.value)
              }
              minLength={8}
              maxLength={128}
              required
            />
          </label>

          <div className="password-requirements">
            <div>
              {f.password.length >= 8 ? "✓" : "○"} At least 8 characters
            </div>

            <div>
              {/[A-Z]/.test(f.password) ? "✓" : "○"} One uppercase letter
            </div>

            <div>
              {/[a-z]/.test(f.password) ? "✓" : "○"} One lowercase letter
            </div>

            <div>
              {/[0-9]/.test(f.password) ? "✓" : "○"} One number
            </div>

            <div>
              {/[^A-Za-z0-9]/.test(f.password)
                ? "✓"
                : "○"}{" "}
              One special character
            </div>
          </div>

          {msg && (
            <div className="signup-error" role="alert">
              <div className="signup-error-icon">!</div>

              <div className="signup-error-content">
                <strong>Unable to create identity</strong>
                <span>{msg}</span>
              </div>

              <button
                type="button"
                className="signup-error-close"
                onClick={() => setMsg("")}
                aria-label="Close error"
              >
                ×
              </button>
            </div>
          )}

          <button
            className="primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating identity..." : "Create identity"}
          </button>

          <p className="muted">
            Already have an identity?{" "}
            <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}