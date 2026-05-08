import React from "react";
import Link from "next/link";
import "../styles/supporthero.css";

const SupportHero = () => {
  return (
    <>
      {/* ── Page Header Banner ── */}
      <section className="support-page-header">
        {/* Decorative blobs */}
        <div className="blob blob-left-top" />
        <div className="blob blob-left-bottom" />
        <div className="blob blob-right-top" />
        <div className="blob blob-right-bottom" />

        <div className="support-header-content">
          <h2 className="support-page-title">Support</h2>
          <nav className="support-breadcrumb">
            <Link href="/">Home</Link>
            <span className="breadcrumb-arrow">→</span>
            <span>Support</span>
          </nav>
        </div>

        {/* X close icon (top right decorative) */}
        <span className="header-close-x">✕</span>
      </section>

      {/* ── Main Hero Section ── */}
      <section className="support-hero-section">
        <div className="support-hero-container">
          <div className="support-hero-left">
            <h1>
              In case you have any
              <br />
              issue, do not
              <br />
              hesitate to get in
              <br />
              touch with us.
            </h1>

            <div className="direct-contact-card">
              <div className="location-icon">
                <span className="check-icon">✓</span>
                <span className="pin-icon">●</span>
              </div>

              <div>
                <h3>Direct Contact</h3>
                <p>
                  Direct Contact Email us at
                  <br />
                  <a href="mailto:Ops@forexacore.net">Ops@forexacore.net</a>
                </p>
              </div>
            </div>
          </div>

          <form className="support-form">
            <div className="input-row">
              <input type="text" placeholder="Full Name" />
              <input type="email" placeholder="Email Address" />
            </div>

            <div className="input-row">
              <input type="text" placeholder="Select Your Country" />
              <input type="tel" placeholder="Phone Number" />
            </div>

            <textarea placeholder="Message"></textarea>

            <button type="submit">
              <span>▣</span>
              Submit
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default SupportHero;