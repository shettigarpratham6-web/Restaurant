"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import "./Auth.css";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("userData"));

    if (
      storedUser &&
      storedUser.email === form.email &&
      storedUser.password === form.password
    ) {
      alert("Login successful! Welcome to Restan Dine 🍴");
      router.push("/");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome Back to Restan Dine 🍷</h2>
      <h3>Login to Continue</h3>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>

      <p>
        Don’t have an account?{" "}
        <span
          className="link"
          onClick={() => router.push("/signup")}
          style={{ cursor: "pointer", color: "#ff6600" }}
        >
          Sign up
        </span>
      </p>
    </div>
  );
}
