"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import "./Auth.css";

export default function SignUp() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(form));
    router.push("/login");
  };

  return (
    <div className="auth-container">
      <h2>Welcome to Restan Dine 🍽️</h2>
      <h3>Create Your Account</h3>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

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

        <button type="submit">Sign Up</button>
      </form>

      <p>
        Already have an account?{" "}
        <span
          className="link"
          onClick={() => router.push("/login")}
          style={{ cursor: "pointer", color: "#ff6600" }}
        >
          Log in
        </span>
      </p>
    </div>
  );
}
