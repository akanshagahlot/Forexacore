import React from "react";
import "../styles/drawtable.css";

const DrawsTable = () => {
  return (
    <section className="draws-section">
      <div className="draws-box">

        <div className="draws-table">

          {/* Upcoming Draws */}
          <div className="draws-bar upcoming">
            <span>Forexacore Upcoming Draws</span>
            <span>Forexacore Draw Terms &amp; Conditions</span>
          </div>

          <div className="draws-row draws-head">
            <span>Prize</span>
            <span>No. of Winners</span>
            <span>Eligible Forexacore Funded Trading Plans</span>
            <span>Draw Date</span>
            <span>Status</span>
            <span>Random.org Verification</span>
          </div>

          {/* Previous Draws */}
          <div className="draws-bar previous">
            <span>Forexacore Previous Draws</span>
          </div>

          <div className="draws-row draws-head previous-head">
            <span>Prize</span>
            <span>No. of Winners</span>
            <span>Eligible Forexacore Funded Trading Plans</span>
            <span>Draw Date</span>
            <span>Status</span>
            <span>Random.org Verification</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DrawsTable;