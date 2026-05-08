import React from "react";
import "../styles/propmeterheader.css";

const PropMeterHeader = ({ onClose }) => {
  return (
    <div className="pmh-wrapper">

      {/* ── Background decoratives ── */}
      <div className="pmh-bg" aria-hidden="true">

        {/* Left blobs */}
        <div className="pmh-blob pmh-blob-left-1" />
        <div className="pmh-blob pmh-blob-left-2" />
        <div className="pmh-blob pmh-blob-left-3" />

        {/* Right blobs */}
        <div className="pmh-blob pmh-blob-right-1" />
        <div className="pmh-blob pmh-blob-right-2" />
        <div className="pmh-blob pmh-blob-right-3" />

        {/* Scattered dots */}
        <div className="pmh-dot pmh-dot-1" />
        <div className="pmh-dot pmh-dot-2" />
        <div className="pmh-dot pmh-dot-3" />
        <div className="pmh-dot pmh-dot-4" />
        <div className="pmh-dot pmh-dot-5" />

        {/* Small chevron top-center */}
        <span className="pmh-chevron">&#8964;</span>

        {/* Stars */}
        <span className="pmh-star pmh-star-1">✦</span>
        <span className="pmh-star pmh-star-2">✦</span>

      </div>

      {/* ── Close button ── */}
      <button
        className="pmh-close"
        onClick={onClose}
        aria-label="Close Forexacore meter for forex prop trading firms"
      >
        &times;
      </button>

      {/* ── Content ── */}
      <div className="pmh-content">

        <h1 className="pmh-title">
          Forexacore Meter for Funded Forex Prop Firm Challenges
        </h1>

        <p className="pmh-desc">
          Our Forexacore meter is a dynamic gauge designed to help traders
          evaluate funded forex prop firm accounts, forex prop trading firms,
          and funded trading plans before purchasing a challenge.
        </p>

        <p className="pmh-desc">
          The more complex the rules are, the harder it becomes to pass.
          Forexacore helps traders searching for the best prop firms forex
          opportunities, instant funded prop firms, prop firms with no time
          limit, and free prop firm challenge accounts.
        </p>

        <p className="pmh-desc">
          Compare Forexacore pricing with forex prop firm pricing from ftmo
          prop firm, tff prop firm, and other best instant funding prop firms
          while using advanced prop firm ea automation and prop firm instant
          funding strategies.
        </p>

        <div className="pmh-seo-content">

          <p>
            Forexacore is trusted by traders using funded trading plans,
            instant funded prop firms, prop firm ea systems, and funded
            forex prop firm accounts worldwide.
          </p>

          <p>
            Analyze challenge difficulty, reduce trading risk, and optimize
            your strategy with Forexacore's advanced forex prop trading firms
            calculator and risk management tools.
          </p>

        </div>

      </div>
    </div>
  );
};

export default PropMeterHeader;