"use client";
import React, { useState } from "react";
import Image from "next/image";
import "../styles/license.css";

export default function License() {
  const [activeTab, setActiveTab] = useState("reassign");
  const [form, setForm] = useState({
    email: "",
    oldAccount: "",
    newAccount: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <div className="license-page">

      {/* ── Background Decoratives ── */}
      <div className="license-bg">
        <div className="lhex lhex-1" />
        <div className="lhex lhex-2" />
        <div className="lhex lhex-3" />
        <div className="lhex lhex-4" />

        <div className="lblob lblob-1" />
        <div className="lblob lblob-2" />
        <div className="lblob lblob-3" />

        <div className="ldot ldot-1" />   {/* blue */}
        <div className="ldot ldot-2" />   {/* purple */}
        <div className="ldot ldot-3" />   {/* blue small */}
        <div className="ldot ldot-4" />   {/* pink small */}
        <div className="ldot ldot-5" />

        <div className="lgeo lgeo-1" />   {/* diamond outline */}
        <div className="lgeo lgeo-2" />

        <div className="lgrid" />
      </div>

      {/* ── Tab Buttons — top right ── */}
      <div className="license-tabs">
        <button
          className={`ltab-btn ${activeTab === "reassign" ? "ltab-active-yellow" : ""}`}
          onClick={() => setActiveTab("reassign")}
        >
          Re-assign
        </button>
        <button
          className={`ltab-btn ${activeTab === "view" ? "ltab-active-pink" : ""}`}
          onClick={() => setActiveTab("view")}
        >
          View Licenses
        </button>
      </div>

      {/* ── Main Content ── */}
      <div className="license-content">

        {/* Left — 3D image */}
        <div className="license-image-col">
          <Image
            src="/images/support/license.png"
            alt="License management illustration"
            width={520}
            height={560}
            className="license-3d-img"
            priority
          />
        </div>

        {/* Right — Form card */}
        <div className="license-card">

          {activeTab === "reassign" && (
            <>
              <h2 className="license-card-title">Re-assign</h2>
              <p className="license-card-subtitle">
                Complete this form to re-assign your license to a new live account
              </p>
              <div className="license-divider" />

              <form className="license-form" onSubmit={handleSubmit}>
                <div className="license-input-wrap">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    className="license-input"
                    required
                  />
                </div>

                <div className="license-input-wrap">
                  <input
                    type="text"
                    name="oldAccount"
                    placeholder="Old Real Account No"
                    value={form.oldAccount}
                    onChange={handleChange}
                    className="license-input"
                    required
                  />
                </div>

                <div className="license-input-wrap">
                  <input
                    type="text"
                    name="newAccount"
                    placeholder="New Real Account No"
                    value={form.newAccount}
                    onChange={handleChange}
                    className="license-input"
                    required
                  />
                </div>

                <button type="submit" className="license-submit-btn">
                  <span className="submit-icon">▣</span>
                  Submit
                </button>
              </form>
            </>
          )}

          {activeTab === "view" && (
            <>
              <h2 className="license-card-title">View Licenses</h2>
              <p className="license-card-subtitle">
                Enter your email to view all licenses linked to your account
              </p>
              <div className="license-divider" />

              <form className="license-form" onSubmit={handleSubmit}>
                <div className="license-input-wrap">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    className="license-input"
                    required
                  />
                </div>

                <button type="submit" className="license-submit-btn">
                  <span className="submit-icon">▣</span>
                  View
                </button>
              </form>
            </>
          )}

        </div>
      </div>
    </div>
  );
}