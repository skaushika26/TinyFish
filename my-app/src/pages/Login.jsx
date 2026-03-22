import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ setUser }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Use your computer's IP address (172.28.110.8)
  const API_URL = 'http://172.28.110.8:5000/api';

  const styles = {
    container: {
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: '#f9fafb'
    },
    card: {
      background: 'white',
      padding: '2.5rem',
      borderRadius: '1.5rem',
      boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
      width: '100%',
      maxWidth: '450px'
    },
    title: {
      fontSize: '2rem',
      color: '#1f2937',
      marginBottom: '0.5rem',
      textAlign: 'center'
    },
    subtitle: {
      color: '#6b7280',
      marginBottom: '2rem',
      textAlign: 'center'
    },
    input: {
      width: '100%',
      padding: '0.875rem',
      marginBottom: '1rem',
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      outline: 'none',
      transition: 'border-color 0.3s'
    },
    button: {
      width: '100%',
      padding: '0.875rem',
      background: '#2563eb',
      color: 'white',
      border: 'none',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background 0.3s'
    },
    googleButton: {
      width: '100%',
      padding: '0.875rem',
      background: 'white',
      color: '#4b5563',
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      fontWeight: '500',
      cursor: 'pointer',
      marginTop: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem'
    },
    toggle: {
      textAlign: 'center',
      marginTop: '1.5rem',
      color: '#6b7280'
    },
    toggleLink: {
      color: '#2563eb',
      cursor: 'pointer',
      textDecoration: 'none',
      fontWeight: '500'
    },
    error: {
      background: '#fee2e2',
      color: '#dc2626',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      marginBottom: '1rem',
      fontSize: '0.875rem'
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = isLogin ? `${API_URL}/auth/login` : `${API_URL}/auth/register`;
      console.log("Sending request to:", endpoint);
      console.log("Form data:", { ...form, password: "***" });
      
      const res = await axios.post(endpoint, {
        name: form.name,
        email: form.email,
        password: form.password
      });
      
      console.log("Response:", res.data);
      
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://172.28.110.8:5000/api/auth/google";
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>{isLogin ? "Welcome Back" : "Create Account"}</h1>
        <p style={styles.subtitle}>
          {isLogin ? "Login to your account" : "Sign up to get started"}
        </p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              style={styles.input}
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          )}
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? "Loading..." : (isLogin ? "Login" : "Sign Up")}
          </button>
        </form>

        <button style={styles.googleButton} onClick={handleGoogleLogin}>
          <span>🔐</span> Continue with Google
        </button>

        <div style={styles.toggle}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span style={styles.toggleLink} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </div>
      </div>
    </div>
  );
}