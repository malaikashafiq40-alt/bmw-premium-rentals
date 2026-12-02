import { useState } from "react";

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://bmwpremiumrentals-jj7o1811.back4.app/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            username,
            password,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed.");
        return;
      }

      setMessage("Login successful!");

      if (onLogin) {
        onLogin();
      }
    } catch (error) {
      setMessage("Cannot connect to the server.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="admin-login">
      <div className="admin-login-card">
        <p className="subtitle">BMW PREMIUM RENTALS</p>

        <h2>
          Admin <span>Login.</span>
        </h2>

        <p>Sign in to manage your booking requests.</p>

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter admin username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            required
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Login"}
          </button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </section>
  );
}

export default AdminLogin;
