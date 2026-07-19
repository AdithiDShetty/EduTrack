import { useState } from "react";
import API from "../../api/axios";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [data, setData] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/admin/login", data);

      if (res.data.user.role !== "admin") {
        return alert("Access denied. Not an admin.");
      }

      login(res.data);
      navigate("/admin/dashboard");
    } catch (err) {
      alert(err.response?.data || "Invalid credentials");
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
          <h2 style={styles.title}>Admin Sign In</h2>
          <p style={styles.subText}>
            Use your admin credentials to continue
          </p>

          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              placeholder="admin@example.com"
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
              Sign in
            </button>
          </form>

          <p style={styles.signup}>
            Don't have an admin account?{" "}
            <span
              style={styles.signupLink}
              onClick={() => navigate("/admin/register")}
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
    fontSize: "15px",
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