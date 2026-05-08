"use client";
import { useState } from "react";
import "../styles/propmeter.css";

// ── helpers ───────────────────────────────────────────────────────────────────

function InfoIcon() {
  return <span className="info-icon" title="More info">?</span>;
}

function computeScore(type, values) {
  let score = 0;
  const days = parseInt(values.minTradingDays) || 1;
  score += Math.max(0, 20 - (days - 1) * 2);

  const p1MaxDD   = parseFloat(values.p1MaxDD)   || 0;
  const p1Target  = parseFloat(values.p1Target)  || 0;
  const p1DailyDD = parseFloat(values.p1DailyDD) || 0;

  if (p1MaxDD   > 0) score += Math.max(0, 15 - p1MaxDD * 1.2);
  if (p1Target  > 0) score += Math.min(20, p1Target * 2);
  if (p1DailyDD > 0) score += Math.max(0, 15 - p1DailyDD * 1.5);

  if (type === "Two Phase Challenge") {
    const p2MaxDD   = parseFloat(values.p2MaxDD)   || 0;
    const p2Target  = parseFloat(values.p2Target)  || 0;
    const p2DailyDD = parseFloat(values.p2DailyDD) || 0;

    if (p2MaxDD   > 0) score += Math.max(0, 10 - p2MaxDD);
    if (p2Target  > 0) score += Math.min(15, p2Target * 1.5);
    if (p2DailyDD > 0) score += Math.max(0, 10 - p2DailyDD);
    score += 10;
  }

  if (values.consistencyRule === "Consistency") score += 8;
  return Math.min(100, Math.round(score));
}

function scoreColor(score) {
  if (score <= 20) return "#22c55e";
  if (score <= 40) return "#84cc16";
  if (score <= 60) return "#f59e0b";
  if (score <= 80) return "#f97316";
  return "#ef4444";
}

function scoreToAngle(score) {
  return -90 + (score / 100) * 180;
}

// Rounding helper — prevents SSR/client floating-point mismatch (hydration fix)
const r = (n) => Math.round(n * 1e6) / 1e6;

// ── Sub-components ────────────────────────────────────────────────────────────

function StepperInput({ placeholder, value, onChange, min = 0 }) {
  const step  = () => onChange(String(Math.max(min, (parseFloat(value) || 0) + 1)));
  const minus = () => onChange(String(Math.max(min, (parseFloat(value) || 0) - 1)));
  return (
    <div className="field-input-group">
      <input
        className="field-input"
        type="number"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        min={min}
      />
      <button className="btn-stepper" onClick={step}>+</button>
      <button className="btn-stepper" onClick={minus}>−</button>
    </div>
  );
}

function PercentInput({ placeholder, value, onChange }) {
  const add = () => onChange(String(Math.max(0, (parseFloat(value) || 0) + 0.5)));
  const sub = () => onChange(String(Math.max(0, (parseFloat(value) || 0) - 0.5)));
  return (
    <div className="field-input-group">
      <input
        className="field-input"
        type="number"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ borderRadius: "8px 0 0 8px", borderRight: "none" }}
      />
      <button className="btn-stepper" onClick={add}>+</button>
      <button className="btn-stepper" onClick={sub}>−</button>
      <button className="btn-percent">%</button>
    </div>
  );
}

// ── Gauge SVG ─────────────────────────────────────────────────────────────────

function GaugeSVG({ score }) {
  const color = scoreColor(score);
  const cx = 160;
  const cy = 170;

  const arcPath = (startDeg, endDeg, innerR, outerRad) => {
    const toRad = (d) => (d * Math.PI) / 180;
    const sx  = r(cx + outerRad * Math.cos(toRad(startDeg)));
    const sy  = r(cy + outerRad * Math.sin(toRad(startDeg)));
    const ex  = r(cx + outerRad * Math.cos(toRad(endDeg)));
    const ey  = r(cy + outerRad * Math.sin(toRad(endDeg)));
    const ix  = r(cx + innerR   * Math.cos(toRad(endDeg)));
    const iy  = r(cy + innerR   * Math.sin(toRad(endDeg)));
    const ix2 = r(cx + innerR   * Math.cos(toRad(startDeg)));
    const iy2 = r(cy + innerR   * Math.sin(toRad(startDeg)));
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return [
      `M ${sx} ${sy}`,
      `A ${outerRad} ${outerRad} 0 ${large} 1 ${ex} ${ey}`,
      `L ${ix} ${iy}`,
      `A ${innerR} ${innerR} 0 ${large} 0 ${ix2} ${iy2}`,
      "Z",
    ].join(" ");
  };

  const segments = [
    { from: 180, to: 216, color: "#22c55e" },
    { from: 216, to: 252, color: "#84cc16" },
    { from: 252, to: 288, color: "#f59e0b" },
    { from: 288, to: 324, color: "#f97316" },
    { from: 324, to: 360, color: "#ef4444" },
  ];

  const needleAngleSVG = 180 + (score / 100) * 180;

  const scaleLabels = [
    { val: "0",   angle: 180 },
    { val: "20",  angle: 216 },
    { val: "40",  angle: 252 },
    { val: "60",  angle: 288 },
    { val: "80",  angle: 324 },
    { val: "100", angle: 360 },
  ];

  const toRad = (d) => (d * Math.PI) / 180;

  return (
    <svg viewBox="0 0 320 200" className="gauge-svg" xmlns="http://www.w3.org/2000/svg">

      {/* Arc segments */}
      {segments.map((seg, i) => (
        <path key={i} d={arcPath(seg.from, seg.to, 90, 130)} fill={seg.color} opacity={0.9} />
      ))}

      {/* Segment labels */}
      {[
        { text: "Very\nGood",   mid: 198, ri: 108 },
        { text: "Good",         mid: 234, ri: 108 },
        { text: "Not Bad",      mid: 270, ri: 108 },
        { text: "Complex",      mid: 306, ri: 108 },
        { text: "Too\nComplex", mid: 342, ri: 108 },
      ].map((lbl, i) => {
        const rad   = toRad(lbl.mid);
        const lx    = r(cx + lbl.ri * Math.cos(rad));
        const ly    = r(cy + lbl.ri * Math.sin(rad));
        const lines = lbl.text.split("\n");
        return (
          <text
            key={i}
            x={lx}
            y={ly - (lines.length - 1) * 6}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="9"
            fontWeight="700"
            fill="#fff"
            style={{ textShadow: "0 1px 2px rgba(0,0,0,0.8)" }}
            transform={`rotate(${lbl.mid - 270}, ${lx}, ${ly})`}
          >
            {lines.map((ln, li) => (
              <tspan key={li} x={lx} dy={li === 0 ? 0 : 13}>{ln}</tspan>
            ))}
          </text>
        );
      })}

      {/* Scale numbers on outer rim */}
      {scaleLabels.map((sl, i) => {
        const rad = toRad(sl.angle);
        const rx  = r(cx + 145 * Math.cos(rad));
        const ry  = r(cy + 145 * Math.sin(rad));
        return (
          <text key={i} x={rx} y={ry} textAnchor="middle" dominantBaseline="middle" fontSize="8" fill="#94a3b8">
            {sl.val}
          </text>
        );
      })}

      {/* Inner dark circle */}
      <circle cx={cx} cy={cy} r={88} fill="#0a0e1a" />

      {/* Needle */}
      <g
        className="gauge-needle"
        style={{
          transform: `rotate(${needleAngleSVG - 180}deg)`,
          transformOrigin: `${cx}px ${cy}px`,
          transition: "transform 0.8s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <line x1={cx} y1={cy} x2={cx} y2={cy - 80} stroke={color} strokeWidth="4" strokeLinecap="round" />
        <polygon points={`${cx},${cy - 84} ${cx - 4},${cy - 72} ${cx + 4},${cy - 72}`} fill={color} />
      </g>

      {/* Center pivot */}
      <circle cx={cx} cy={cy} r={8} fill="#1a2235" stroke="#2d3f5e" strokeWidth="2" />

      {/* Score circle */}
      <circle cx={cx} cy={cy + 30} r={30} fill={color} />
      <text x={cx} y={cy + 30} textAnchor="middle" dominantBaseline="middle" fontSize="18" fontWeight="800" fill="#000">
        {score}
      </text>

    </svg>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function Propmeter() {
  const [challengeType,    setChallengeType]    = useState("One Phase Challenge");
  const [dropdownOpen,     setDropdownOpen]      = useState(false);
  const [consistencyOpen,  setConsistencyOpen]   = useState(false);

  const [values, setValues] = useState({
    accountSize: "",
    cost: "",
    minTradingDays: "1",
    p1MaxDD: "",
    p1Target: "",
    p1DailyDD: "",
    p2MaxDD: "",
    p2Target: "",
    p2DailyDD: "",
    consistencyRule: "Free",
  });

  const score      = computeScore(challengeType, values);
  const set        = (key) => (val) => setValues((v) => ({ ...v, [key]: val }));
  const isTwoPhase = challengeType === "Two Phase Challenge";

  return (
    <div className="propmeter-wrapper">

      {/* ── Challenge Type Selector ── */}
      <div className="challenge-selector">
        <button
          className={`challenge-selector-btn${dropdownOpen ? " open" : ""}`}
          onClick={() => setDropdownOpen((o) => !o)}
        >
          <span>{challengeType}</span>
          <span className="arrow" />
        </button>
        {dropdownOpen && (
          <div className="challenge-dropdown">
            {["One Phase Challenge", "Two Phase Challenge"].map((t) => (
              <div
                key={t}
                className="challenge-dropdown-item"
                style={t === challengeType ? { background: "#2a3550" } : {}}
                onClick={() => { setChallengeType(t); setDropdownOpen(false); }}
              >
                {t}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Main Grid ── */}
      <div className="propmeter-main">

        {/* Left: Form Card
            KEY CHANGE — modifier class switches the card border/bg style */}
        <div className={`form-card ${isTwoPhase ? "form-card--two-phase" : "form-card--one-phase"}`}>
          <div className="form-card-header">{challengeType}</div>
          <div className="form-fields">

            <div className="field-row">
              <div className="field-label">Account Size <InfoIcon /></div>
              <StepperInput placeholder="Enter Amount" value={values.accountSize} onChange={set("accountSize")} />
            </div>

            <div className="field-row">
              <div className="field-label">Cost <InfoIcon /></div>
              <StepperInput placeholder="Enter The Cost" value={values.cost} onChange={set("cost")} />
            </div>

            <div className="field-row">
              <div className="field-label">Min Trading Days <InfoIcon /></div>
              <StepperInput placeholder="Min Trading Days" value={values.minTradingDays} onChange={set("minTradingDays")} min={1} />
            </div>

            <div className="field-row">
              <div className="field-label">#1 Max DD <InfoIcon /></div>
              <PercentInput placeholder="Phase 01 Max DD" value={values.p1MaxDD} onChange={set("p1MaxDD")} />
            </div>

            <div className="field-row">
              <div className="field-label">#1 Target <InfoIcon /></div>
              <PercentInput placeholder="Phase 01 Target %" value={values.p1Target} onChange={set("p1Target")} />
            </div>

            <div className="field-row">
              <div className="field-label">#1 Daily DD (3%-10%) <InfoIcon /></div>
              <PercentInput placeholder="Phase 01 Daily DD" value={values.p1DailyDD} onChange={set("p1DailyDD")} />
            </div>

            {/* Two Phase extra fields */}
            {isTwoPhase && (
              <>
                <div className="field-row">
                  <div className="field-label">#2 Max DD <InfoIcon /></div>
                  <PercentInput placeholder="Phase 02 Max DD" value={values.p2MaxDD} onChange={set("p2MaxDD")} />
                </div>
                <div className="field-row">
                  <div className="field-label">#2 Target <InfoIcon /></div>
                  <PercentInput placeholder="Phase 02 Target %" value={values.p2Target} onChange={set("p2Target")} />
                </div>
                <div className="field-row">
                  <div className="field-label">#2 Daily DD (3%-10%) <InfoIcon /></div>
                  <PercentInput placeholder="Phase 02 Daily DD" value={values.p2DailyDD} onChange={set("p2DailyDD")} />
                </div>
              </>
            )}

            {/* Consistency Rule */}
            <div className="field-row">
              <div className="field-label">Consistency Rule <InfoIcon /></div>
              <div className="consistency-wrapper" style={{ flex: 1 }}>
                <button
                  className="field-input consistency-btn"
                  onClick={() => setConsistencyOpen((o) => !o)}
                >
                  {values.consistencyRule}
                </button>
                {consistencyOpen && (
                  <div className="consistency-dropdown">
                    {["Free", "Consistency"].map((opt) => (
                      <div
                        key={opt}
                        className={`consistency-dropdown-item${values.consistencyRule === opt ? " selected" : ""}`}
                        onClick={() => { set("consistencyRule")(opt); setConsistencyOpen(false); }}
                      >
                        {opt}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Right: Gauge */}
        <div className="gauge-panel">
          <div className="gauge-title-box">
            <h2>How Complex is Your Challenge?</h2>
            <p>On a scale from 0 to 100, enter your challenge rules and find out how complex it is.</p>
          </div>
          <div className="gauge-svg-container">
            <GaugeSVG score={score} />
          </div>
          <div className="cta-box">
            <p>Insure your Prop challenges against failure with forexacore, pass or recover your challenge fees!</p>
            <button className="cta-btn">Get Started</button>
          </div>
        </div>

      </div>
    </div>
  );
}