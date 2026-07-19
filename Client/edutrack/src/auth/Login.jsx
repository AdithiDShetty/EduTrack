import { useState } from "react";
import API from "../api/axios";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", data);
      if (res.data.user.role !== "user") {
  return alert("Invalid login. Use admin login page.");
}

login(res.data);
navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      
      {/* LEFT SIDE IMAGE */}
      <div style={styles.left}>
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="learning"
          style={styles.image}
        />
      </div>

      {/* RIGHT SIDE LOGIN */}
      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.title}>Welcome back</h2>
          <p style={styles.subText}>
            Sign in to your EduTrack account
          </p>

          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={data.email}
              onChange={(e) =>
                setData({ ...data, email: e.target.value })
              }
              style={styles.input}
              required
            />

            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={data.password}
              onChange={(e) =>
                setData({ ...data, password: e.target.value })
              }
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button}>
              Sign In
            </button>
          </form>

          <p style={styles.signup}>
            Don't have an account?{" "}
            <span
              style={styles.signupLink}
              onClick={() => navigate("/Register")}
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100%",
  },

  left: {
    flex: 1,
    backgroundColor: "#e5e7eb",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },

  card: {
    width: "420px",
  },

  title: {
    fontSize: "34px",
    fontWeight: "700",
    marginBottom: "8px",
  },

  subText: {
    color: "#6b7280",
    fontSize: "15px",  // slightly bigger
    marginBottom: "25px",
  },

  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "5px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "18px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "15px",
  },

  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "16px",
  },

  signup: {
    marginTop: "15px",
    fontSize: "14px",
  },

  signupLink: {
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "500",
  },
};