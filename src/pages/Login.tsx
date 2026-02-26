"use client";

import { useState } from "react";
import { Grid } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import '../styles/login.css';


const mockUsers = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    name: "System Admin",
    email: "admin@localboard.com",
    role: "admin",
    avatar: "https://i.pravatar.cc/150?img=60",
    permissions: ["manage_all", "view_reports", "manage_users"]
  },
  {
    id: 2,
    username: "john",
    password: "user123",
    name: "John Doe",
    email: "john@email.com",
    role: "user",
    avatar: "https://i.pravatar.cc/150?img=1",
    location: "New York",
    problemsPosted: 3,
    problemsResolved: 1
  },
  {
    id: 3,
    username: "sarah_service",
    password: "provider123",
    name: "Sarah Johnson",
    email: "sarah@services.com",
    role: "service_provider",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 4.8,
    specialty: ["Plumbing", "Electrical"],
    completedJobs: 42
  },
  {
    id: 4,
    username: "serviceProvider",
    password: "plumber123",
    name: "Mike Wilson",
    email: "mike@plumbing.com",
    role: "service_provider",
    avatar: "https://i.pravatar.cc/150?img=8",
    rating: 4.5,
    specialty: ["Plumbing", "Carpentry"],
    completedJobs: 27
  },
  {
    id: 5,
    username: "emma_home",
    password: "home123",
    name: "Emma Davis",
    email: "emma@home.com",
    role: "user",
    avatar: "https://i.pravatar.cc/150?img=12",
    location: "Queens, NY",
    problemsPosted: 5,
    problemsResolved: 3
  }
];

function Login() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError(""); // Clear error when user types
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call delay
    setTimeout(() => {
      // Find user in mock data
      const user = mockUsers.find(
        u => u.username === form.username && u.password === form.password
      );

      if (user) {
        // Store user in localStorage for session management
        localStorage.setItem("currentUser", JSON.stringify(user));
        
        // Show success message
        alert(`Welcome back, ${user.name}! Redirecting to your dashboard...`);
        
        // Redirect based on role
        switch(user.role) {
          case "admin":
            navigate("/admin");
            break;
          case "service_provider":
            navigate("/provider");
            break;
          default:
            navigate("/dashboard");
        }
      } else {
        setError("Invalid username or password. Please try again.");
      }
      setLoading(false);
    }, 1000); 
  };

  
  const handleQuickLogin = (username: string, password: string) => {
    setForm({ username, password });

    setTimeout(() => {
      const user = mockUsers.find(u => u.username === username && u.password === password);
      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        
        switch(user.role) {
          case "admin":
            navigate("/admin");
            break;
          case "service_provider":
            navigate("/provider");
            break;
          default:
            navigate("/dashboard");
        }
      }
    }, 100);
  };

  return (
    <Grid container className="login-container" sx={{ gap: 0 }}>
      <Grid size={6} className="login-form">
        <h2>Sign In</h2>
        
        {/* Quick Login Demo Section */}
        <div className="demo-login-section">
          <h4>Demo Logins (Click to try):</h4>
          <div className="demo-buttons">
            <button 
              type="button"
              className="demo-btn admin-btn"
              onClick={() => handleQuickLogin("admin", "admin123")}
            >
              <span className="role-badge">Admin</span>
              admin / admin123
            </button>
            <button 
              type="button"
              className="demo-btn user-btn"
              onClick={() => handleQuickLogin("john_doe", "user123")}
            >
              <span className="role-badge">User</span>
              john_doe / user123
            </button>
            <button 
              type="button"
              className="demo-btn provider-btn"
              onClick={() => handleQuickLogin("sarah_service", "provider123")}
            >
              <span className="role-badge">Provider</span>
              sarah_service / provider123
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="forgot-password">
            <a href="#">Forgot password?</a>
          </div>
        </form>

        <div className="arrow-container">
          <div className="arrow float-arrow">
            <svg className="arrow-icon" viewBox="0 0 24 24">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
            <span className="arrow-text">Welcome Back!</span>
          </div>
        </div>
      </Grid>

      <Grid size={6}>
        <div className="signup-info">
          <h1>LocalBoard</h1>
          <h2>Community Problem-Solving Platform</h2>
          <div className="role-explanation">
            <div className="role-card">
              <h3>👤 Regular User</h3>
              <ul>
                <li>Post problems in your community</li>
                <li>Browse service providers</li>
                <li>Track problem resolution</li>
                <li>Rate completed services</li>
              </ul>
            </div>
            <div className="role-card">
              <h3>🔧 Service Provider</h3>
              <ul>
                <li>Find jobs in your area</li>
                <li>Apply to solve problems</li>
                <li>Build your reputation</li>
                <li>Get paid for your services</li>
              </ul>
            </div>
            <div className="role-card">
              <h3>👑 Admin</h3>
              <ul>
                <li>Manage all users</li>
                <li>Monitor platform activity</li>
                <li>Approve service providers</li>
                <li>Generate reports</li>
              </ul>
            </div>
          </div>
          <p>Join our community and make a difference!</p>
          <Link to="/register">
            <button className="signup-button">Create Account</button>
          </Link>
        </div>
      </Grid>
    </Grid>
  );
}

export default Login;