"use client";
import React, { useState } from "react";
import "../styles/affiliatepage.css";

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

const AffiliatePage = () => {
  const [country, setCountry] = useState("");
  const [agreed, setAgreed] = useState(false);

  return (
    <section className="affiliate-section">
      <div className="affiliate-container">

        {/* ── Left ── */}
        <div className="affiliate-left">
          <h1>
            Become a Forexacore Affiliate for the Best Prop Firms Forex Traders Trust
          </h1>


          <img
            src="images/art/affi.png"
            alt="Forexacore affiliate for forex prop trading firms"
            className="affiliate-image"
          />

          <p className="affiliate-extra-text">
            Join traders exploring ftmo prop firm alternatives, tff prop firm
            programs, free prop firm challenge opportunities, and prop firm
            instant funding solutions with transparent Forexacore pricing.
          </p>
        </div>

        {/* ── Form Card ── */}
        <div className="affiliate-form-card">
          <form onSubmit={(e) => e.preventDefault()}>

            <input
              type="text"
              placeholder="First Name"
              className="aff-input"
              required
            />

            <input
              type="text"
              placeholder="Last Name"
              className="aff-input"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              className="aff-input"
              required
            />

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className={`aff-input aff-select ${
                !country ? "placeholder-active" : ""
              }`}
              required
            >
              <option value="" disabled>
                Select Your Country
              </option>

              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <input
              type="tel"
              placeholder="Phone Number"
              className="aff-input"
              required
            />

            <input
              type="url"
              placeholder="Website"
              className="aff-input"
            />

            <input
              type="text"
              placeholder="Company Name"
              className="aff-input"
            />

            <div className="affiliate-seo-text">
              <p>
                Promote one of the best instant funding prop firms with
                competitive forex prop firm pricing, advanced funded trading
                plans, and powerful prop firm EA compatibility for modern
                forex traders.
              </p>

              <p>
                Forexacore helps affiliates target users searching for forex
                prop trading firms, free prop firm challenge accounts,
                instant funded prop firms, and trusted alternatives to ftmo
                prop firm and tff prop firm models.
              </p>
            </div>

            <label className="affiliate-checkbox">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                required
              />

              <span>
                By submitting the form you agree to the{" "}
                <a href="#">Forexacore Privacy Policy</a> and{" "}
                <a href="#">
                  Forexacore Affiliate Terms &amp; Conditions.
                </a>
              </span>
            </label>

            <button type="submit" className="affiliate-submit">
              ▣ Submit
            </button>

          </form>
        </div>
      </div>

      {/* ── Telegram Bar ── */}
      <div className="telegram-bar">
        <div className="telegram-content">

          <span className="telegram-icon">
            {/* Paper-plane SVG */}
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
              <path
                d="M22 2L11 13"
                stroke="#29a8e8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M22 2L15 22L11 13L2 9L22 2Z"
                stroke="#29a8e8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span>
            Join Forexacore on Telegram for updates on free prop firm challenge
            offers, prop firm instant funding, funded trading plans, and
            special promotions!
          </span>

          <button>Join Now!</button>

        </div>
      </div>
    </section>
  );
};

export default AffiliatePage;