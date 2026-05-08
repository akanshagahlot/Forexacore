"use client";
import React, { useState } from "react";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Forexacore Sign in with:", email);
  };

  return (
    <div className="login-page">

      {/* ── Decorative Background Layer ── */}
      <div className="login-bg">

        {/* Hexagons */}
        <div className="hex hex-1" />
        <div className="hex hex-2" />
        <div className="hex hex-3" />
        <div className="hex hex-4" />
        <div className="hex hex-5" />
        <div className="hex hex-6" />

        {/* Blobs */}
        <div className="blob-bg blob-1" />
        <div className="blob-bg blob-2" />
        <div className="blob-bg blob-3" />
        <div className="blob-bg blob-4" />
        <div className="blob-bg blob-5" />

        {/* Dots */}
        <div className="dot dot-1" />
        <div className="dot dot-2" />
        <div className="dot dot-3" />
        <div className="dot dot-4" />
        <div className="dot dot-5" />
        <div className="dot dot-6" />

        {/* Small geo shapes */}
        <div className="geo geo-1" />
        <div className="geo geo-2" />
        <div className="geo geo-3" />

        {/* Grid lines */}
        <div className="grid-lines" />
      </div>

      {/* ── Login Card ── */}
      <div className="login-card-wrapper">
        <div className="login-card">

          <button className="card-close-btn" aria-label="Close">
            ✕
          </button>

          <h1 className="login-title">
            Login with your Forexacore Account
          </h1>

          <p className="login-subtitle">
            Login to access all Forexacore premium features
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-input-group">
              <input
                type="email"
                className="login-email-input"
                placeholder="Enter Your Email Address To Verify"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit" className="login-signin-btn">
                Sign In
              </button>
            </div>
          </form>

        </div>
      </div>

    </div>
  );
}