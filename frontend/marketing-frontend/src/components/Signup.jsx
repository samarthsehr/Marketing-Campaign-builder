import { useState } from "react";
import API_BASE_URL from "../api";

function Signup({ setPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSignup = async (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setMessage("Please fill all the fields!");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMessage("Please enter a valid email address!");
      return;
    }

    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordPattern.test(password)) {
      setMessage(
        "Password must be at least 8 characters and include uppercase, lowercase, number and special character.",
      );
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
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
        setMessage(data.message || "Unable to create your account. Please try again.");
      }
    } catch (error) {
      console.log("Signup Error:", error);
      setMessage("Unable to sign up. Please try again.");
    }
  };

  return (
    <main className="signup-page">
      <section className="signup-card" aria-labelledby="signup-heading">
        <div className="signup-heading-group">
          <span className="signup-brand-mark" aria-hidden="true">✳</span>
          <p className="signup-eyebrow">CAMPAIGNLY</p>
          <h2 id="signup-heading">Create Account</h2>
          <p className="signup-intro">Start building smarter campaigns for your business.</p>
        </div>

        <form onSubmit={handleSignup} noValidate>
        <div className="signup-fields">
          <div className="signup-field">
            <label htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setMessage("");
              }}
            />
          </div>

          <div className="signup-field">
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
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
            <label htmlFor="signup-password">Password</label>
            <div className="signup-password-control">
              <input
                id="signup-password"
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

        {message && (
          <p
            className={message === "Account created successfully! You can now log in." ? "form-success" : "form-error"}
            role={message === "Account created successfully! You can now log in." ? "status" : "alert"}
          >
            {message}
          </p>
        )}
        <button className="signup-submit" type="submit">Create account <span aria-hidden="true">↗</span></button>
        </form>
        <p className="signup-login-prompt">
          Already have an account?
          <button className="signup-login-link" type="button" onClick={() => setPage("login")}>Log in</button>
        </p>
      </section>
    </main>
  );
}

export default Signup;
