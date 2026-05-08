"use client";
import "../styles/propheader.css";

export default function CalculatorHeader() {
  return (
    <section className="calc-header">

      {/* ── Decorative background blobs (match screenshot) ── */}
      <div className="calc-blob calc-blob-left" />
      <div className="calc-blob calc-blob-right" />

      {/* ── Dot grid overlay ── */}
      <div className="calc-dots" />

      <div className="calc-header-content">
        <h1 className="calc-title">Forexacore Calculator</h1>

        <p className="calc-desc">
          forexacore calculator helps you understand how much you'd need in your live account for
          <br />
          the free prop firm challenge phases and to pass the challenge or recover your forexacore pricing fees.
        </p>

        <p className="calc-desc calc-desc-second">
          Moreover, it gives you an idea about the potential profit
          <br />
          you could make in the funded forex prop firm account after passing the challenge with instant funded prop firms.
        </p>
      </div>
    </section>
  );
}