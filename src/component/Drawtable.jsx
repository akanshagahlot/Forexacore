import React from "react";
import "../styles/drawtable.css";
const DrawsTable = () => {
  return (
    <section className="draws-section">
      <div className="draws-box">
        <div className="draws-table">
          <div className="draws-bar upcoming">
            <span>Upcoming Draws</span>
            <span>Draw Terms &amp; Conditions</span>
          </div>

          <div className="draws-row draws-head">
            <span>Prize</span>
            <span>No. of Winners</span>
            <span>Eligible Plans</span>
            <span>Draw Date</span>
            <span>Status</span>
            <span>Random.org Verification</span>
          </div>

          <div className="draws-bar previous">
            <span>Previous Draws</span>
          </div>

          <div className="draws-row draws-head previous-head">
            <span>Prize</span>
            <span>No. of Winners</span>
            <span>Eligible Plans</span>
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