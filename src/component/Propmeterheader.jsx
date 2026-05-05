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
        aria-label="Close Propmeter"
      >
        &times;
      </button>

      {/* ── Content ── */}
      <div className="pmh-content">
        <h1 className="pmh-title">Propmeter</h1>
        <p className="pmh-desc">
          Our Propmeter is a dynamic gauge that is designed to help you
          understand and assess the quality of a challenge before purchasing it.
          The more complex the rules are, the harder it will be to pass.
        </p>
      </div>
    </div>
  );
};

export default PropMeterHeader;