import { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/admin/register", data);
      alert("Admin account created!");
      navigate("/admin/login");
    } catch (err) {
      alert(err.response?.data || "Error creating admin");
    }
  };

  return (
    <div style={styles.container}>
      
      {/* LEFT IMAGE */}
      <div style={styles.left}>
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="learning"
          style={styles.image}
        />
      </div>

      {/* RIGHT FORM */}
      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.title}>Create Admin Account</h2>
          <p style={styles.subText}>Register as an admin</p>

          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Display Name</label>
            <input
              type="text"
              placeholder="Admin Name"
              value={data.name}
              onChange={(e) =>
                setData({ ...data, name: e.target.value })
              }
              style={styles.input}
              required
            />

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
              Create Admin
            </button>
          </form>

          <p style={styles.footerText}>
            Already have an account?{" "}
            <span
              style={styles.link}
              onClick={() => navigate("/admin/login")}
            >
              Sign in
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
  },

  left: {
    flex: 1,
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
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "420px",
  },

  title: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "5px",
  },

  subText: {
    color: "#6b7280",
    marginBottom: "25px",
  },

  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "500",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "18px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
  },

  footerText: {
    marginTop: "15px",
    fontSize: "14px",
  },

  link: {
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "500",
  },
};