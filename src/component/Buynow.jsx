"use client";
import { useState } from "react";
import Image from "next/image";
import "../styles/buynow.css";

const plans = [
  "Starter Plan",
  "Basic Plan",
  "Standard Plan",
  "Pro Plan",
  "Elite Plan",
];

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Singapore",
  "UAE",
  "Other",
];

export default function BuyNow() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    country: "",
    phone: "",
    plan: "",
    promoCode: "",
    agreed: false,
  });

  const [promoApplied, setPromoApplied] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleApply = () => {
    if (formData.promoCode.trim()) {
      setPromoApplied(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Forexacore Form submitted:", formData);
  };

  return (
    <div className="buynow-wrapper">

      {/* ── Background Image Layer ── */}
      <div className="buynow-bg">
        <Image
          src="/images/buynow/back.png"
          alt="Forexacore forex prop firm pricing background"
          fill
          className="buynow-bg-img"
          priority
          quality={90}
        />
        <div className="buynow-bg-overlay" />
      </div>

      {/* Floating blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="buynow-container">

        {/* Left illustration */}
        <div className="buynow-illustration">
          <Image
            src="/images/buynow/main.png"
            alt="Forexacore funded forex prop firm illustration"
            width={520}
            height={520}
            className="illustration-img"
            priority
          />
        </div>

        {/* Right form card */}
        <div className="buynow-card">

          <h1 className="buynow-title">
            Buy Forexacore Funded Trading Plans
          </h1>

          <p className="buynow-subtitle">
            Select your preferred Forexacore plan — one of the best prop firms forex traders trust
          </p>

          <form className="buynow-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className={`form-input form-select ${
                  !formData.country ? "placeholder-active" : ""
                }`}
                required
              >
                <option value="" disabled>
                  Select Your Country
                </option>
                {countries.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <select
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                className={`form-input form-select ${
                  !formData.plan ? "placeholder-active" : ""
                }`}
                required
              >
                <option value="" disabled>
                  Select Your Forexacore Plan
                </option>
                {plans.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="form-group promo-group">
              <input
                type="text"
                name="promoCode"
                placeholder="Forexacore Promo Code"
                value={formData.promoCode}
                onChange={handleChange}
                className={`form-input promo-input ${
                  promoApplied ? "promo-applied" : ""
                }`}
              />
              <button
                type="button"
                className="apply-btn"
                onClick={handleApply}
              >
                {promoApplied ? "Applied ✓" : "Apply"}
              </button>
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreed"
                  checked={formData.agreed}
                  onChange={handleChange}
                  className="checkbox-input"
                  required
                />
                <span className="checkbox-custom" />
                <span className="checkbox-text">
                  By buying a Forexacore instant funded prop firms license, you are agreeing to our{" "}
                  <a href="#" className="policy-link">Privacy Policy</a>{" "}
                  &{" "}
                  <a href="#" className="policy-link">Terms Of Service</a>
                </span>
              </label>
            </div>

            <button type="submit" className="submit-btn">
              <span className="lock-icon">🔒</span>
              Submit
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}