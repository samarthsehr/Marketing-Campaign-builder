import { useState } from "react";
import API_BASE_URL from "../api";

function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter email and password!");
      return;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMessage("Please enter a valid email address!");
      return;
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userName", data.user.name);
        setPage("dashboard");
      } else {
        setMessage(data.message || "Unable to login. Please check your details and try again.");
      }
    } catch (error) {
      console.log("Login Error:", error);
      setMessage("Unable to login. Please try again.");
    }
  };

  return (
    <main className="signup-page login-page">
      <section className="signup-card login-card" aria-labelledby="login-heading">
        <div className="signup-heading-group">
          <span className="signup-brand-mark" aria-hidden="true">✳</span>
          <p className="signup-eyebrow">CAMPAIGNLY</p>
          <h2 id="login-heading">Welcome back</h2>
          <p className="signup-intro">Log in to continue building smarter campaigns.</p>
        </div>

        <form onSubmit={handleLogin} noValidate>
        <div className="signup-fields">
          <div className="signup-field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
            />
          </div>

          <div className="signup-field">
            <label htmlFor="login-password">Password</label>
            <div className="signup-password-control">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setMessage("");
                }}
              />
              <button
                className="signup-password-toggle"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
        </div>

        {message && <p className="form-error" role="alert">{message}</p>}
        <button className="signup-submit" type="submit">Log in <span aria-hidden="true">↗</span></button>
        </form>
        <p className="signup-login-prompt">
          Don&apos;t have an account?
          <button className="signup-login-link" type="button" onClick={() => setPage("signup")}>Create account</button>
        </p>
      </section>
    </main>
  );
}

export default Login;
