import React, { useState } from "react";
import "../styles/Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Login request sent!");
  };

  return (
    <section className="login-section">
      <h1 className="page-title">Login</h1>
      <p className="page-subtitle">
        Sign in for admin page
      </p>

      <div className="card login-card">
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="identifier">Username or Email</label>
            <input
              id="identifier"
              name="identifier"
              type="text"
              placeholder="Enter your username or email"
              value={formData.identifier}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          

          <button type="submit" className="btn-primary login-btn">
            Login
          </button>

          
        </form>
      </div>
    </section>
  );
};

export default Login;
