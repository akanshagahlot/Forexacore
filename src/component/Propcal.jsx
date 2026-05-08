"use client";

import React, { useState, useRef, useEffect } from "react";
import "../styles/propcal.css";

const MODES = [
  { key: "one_phase", label: "One Phase Challenge" },
  { key: "two_phase", label: "Two Phase Challenge" },
  { key: "funded",    label: "Funded Account" },
];

export default function PropCal() {
  const [active, setActive]             = useState("funded");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scenario, setScenario]         = useState(1);
  const dropdownRef                     = useRef(null);

  const [form, setForm] = useState({
    accountSize: "",
    investment:  "",
    split:       "",
    maxDD:       "",
    cost:        "",
    target:      "",
    tradingMode: "",
    // Two phase specific
    phase1MaxDD:  "",
    phase1Target: "",
    phase2MaxDD:  "",
    phase2Target: "",
  });

  /* close dropdown when clicking outside */
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const update = (key, val) => setForm({ ...form, [key]: val });
  const inc    = (key) => update(key, Number(form[key] || 0) + 1);
  const dec    = (key) => update(key, Math.max(0, Number(form[key] || 0) - 1));

  const activeLabel = MODES.find((m) => m.key === active)?.label ?? "Funded Account";

  /* ── One Phase calculations ── */
  const accountSize   = parseFloat(form.accountSize) || 0;
  const cost          = parseFloat(form.cost)        || 0;
  const maxDD         = parseFloat(form.maxDD)        || 0;
  const target        = parseFloat(form.target)       || 0;

  const maxDDAmount   = accountSize * (maxDD   / 100);
  const targetAmount  = accountSize * (target  / 100);
  const requiredLive  = maxDD > 0 ? (cost / (maxDD / 100)).toFixed(2) : "";

  const liveVolume = accountSize > 0 && targetAmount > 0
    ? (cost / targetAmount).toFixed(2) : "–";
  const propVolume = liveVolume;
  const liveTP     = target > 0 ? (target * 10).toFixed(0) : "–";
  const liveSL     = maxDD  > 0 ? (maxDD  * 10).toFixed(0) : "–";
  const propSL     = liveTP;
  const propTP     = liveSL;
  const profitLive = targetAmount > 0 ? `$${targetAmount.toFixed(2)}` : "$0";
  const lossLive   = maxDDAmount  > 0 ? `$${maxDDAmount.toFixed(2)}`  : "$";
  const lossProp   = maxDDAmount  > 0 ? `$${maxDDAmount.toFixed(2)}`  : "$";
  const profitProp = targetAmount > 0 ? `$${targetAmount.toFixed(2)}` : "$";

  /* ── Two Phase calculations ── */
  const phase1MaxDD   = parseFloat(form.phase1MaxDD)  || 0;
  const phase1Target  = parseFloat(form.phase1Target) || 0;
  const phase2MaxDD   = parseFloat(form.phase2MaxDD)  || 0;
  const phase2Target  = parseFloat(form.phase2Target) || 0;

  // Phase 1
  const p1MaxDDAmount  = accountSize * (phase1MaxDD  / 100);
  const p1TargetAmount = accountSize * (phase1Target / 100);
  const p1LiveVolume   = accountSize > 0 && p1TargetAmount > 0 ? (cost / p1TargetAmount).toFixed(2) : "–";
  const p1LiveTP       = phase1Target > 0 ? (phase1Target * 10).toFixed(0) : "–";
  const p1LiveSL       = phase1MaxDD  > 0 ? (phase1MaxDD  * 10).toFixed(0) : "–";
  const p1PropSL       = p1LiveTP;
  const p1PropTP       = p1LiveSL;
  const p1ProfitLive   = p1TargetAmount > 0 ? `$${p1TargetAmount.toFixed(2)}` : "$";
  const p1LossLive     = p1MaxDDAmount  > 0 ? `$${p1MaxDDAmount.toFixed(2)}`  : "$";
  const p1LossProp     = p1MaxDDAmount  > 0 ? `$${p1MaxDDAmount.toFixed(2)}`  : "$";
  const p1ProfitProp   = p1TargetAmount > 0 ? `$${p1TargetAmount.toFixed(2)}` : "$";

  // Phase 2
  const p2MaxDDAmount  = accountSize * (phase2MaxDD  / 100);
  const p2TargetAmount = accountSize * (phase2Target / 100);
  const p2LiveVolume   = accountSize > 0 && p2TargetAmount > 0 ? (cost / p2TargetAmount).toFixed(2) : "–";
  const p2LiveTP       = phase2Target > 0 ? (phase2Target * 10).toFixed(0) : "–";
  const p2LiveSL       = phase2MaxDD  > 0 ? (phase2MaxDD  * 10).toFixed(0) : "–";
  const p2PropSL       = p2LiveTP;
  const p2PropTP       = p2LiveSL;
  const p2ProfitLive   = p2TargetAmount > 0 ? `$${p2TargetAmount.toFixed(2)}` : "$";
  const p2LossLive     = p2MaxDDAmount  > 0 ? `$${p2MaxDDAmount.toFixed(2)}`  : "$";
  const p2LossProp     = p2MaxDDAmount  > 0 ? `$${p2MaxDDAmount.toFixed(2)}`  : "$";
  const p2ProfitProp   = p2TargetAmount > 0 ? `$${p2TargetAmount.toFixed(2)}` : "$";

  // Two phase required live
  const twoPhaseRequiredLive = phase1MaxDD > 0 ? (cost / (phase1MaxDD / 100)).toFixed(2) : "";

  // Cost to get funded (two phase): cost * 1.10 (spread/commissions/swaps 10%)
  const spreadFactor = 0.10;
  const costToGetFunded = cost > 0 ? (cost * (1 + spreadFactor)).toFixed(2) : "";

  /* ── Funded Account calculations ── */
  const investment     = parseFloat(form.investment) || 0;
  const split          = parseFloat(form.split)      || 0;
  const fundedSize     = parseFloat(form.accountSize)|| 0;
  const fundedMaxDD    = parseFloat(form.maxDD)      || 0;
  const fundedDDAmount = fundedSize * (fundedMaxDD / 100);
  const profitOnLive   =
    investment > 0 && split > 0
      ? ((fundedDDAmount * split) / 100 - investment).toFixed(2)
      : "0";
  const lossOnProp = fundedDDAmount > 0 ? fundedDDAmount.toFixed(2) : "";

  /* ── shared outcomes block (reused for one phase) ── */
  const OutcomesTable = () => (
    <div className="outcomes-card">
      <div className="outcomes-title">1st Phase Potential Outcomes</div>
      <div className="outcomes-table">
        <div className="outcomes-header">
          <div className="outcomes-col-label">LIVE Account</div>
          <div className="outcomes-col-label">PROP Account</div>
        </div>
        {[
          { l: "Volume",        lv: liveVolume, r: "Volume",        rv: propVolume },
          { l: "Live TP (Pips)",lv: liveTP,     r: "Prop SL (Pips)",rv: propSL    },
          { l: "Live SL (Pips)",lv: liveSL,     r: "Prop TP (Pips)",rv: propTP    },
          { l: "Profit On Live",lv: profitLive, r: "Loss On Prop",  rv: lossProp,  lc: "green", rc: "red"   },
          { l: "Loss On Live",  lv: lossLive,   r: "Profit on Prop",rv: profitProp,lc: "red",   rc: "green" },
        ].map(({ l, lv, r, rv, lc, rc }, i) => (
          <div className="outcomes-row" key={i}>
            <div className="outcomes-cell">
              <span className="oc-name">{l}</span>
              <span className={`oc-val${lc ? " " + lc : ""}`}>{lv}</span>
            </div>
            <div className="outcomes-cell">
              <span className="oc-name">{r}</span>
              <span className={`oc-val${rc ? " " + rc : ""}`}>{rv}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  /* ── Two Phase outcomes tables ── */
  const TwoPhaseOutcomes = () => (
    <>
      {/* 1st Phase Potential Outcomes */}
      <div className="outcomes-card">
        <div className="outcomes-title">1st Phase Potential Outcomes</div>
        <div className="outcomes-table">
          <div className="outcomes-header">
            <div className="outcomes-col-label">LIVE Account</div>
            <div className="outcomes-col-label">PROP Account</div>
          </div>
          {[
            { l: "Volume",        lv: p1LiveVolume, r: "Volume",         rv: p1LiveVolume },
            { l: "Live TP (Pips)",lv: p1LiveTP,     r: "Prop SL (Pips)", rv: p1PropSL    },
            { l: "Live SL (Pips)",lv: p1LiveSL,     r: "Prop TP (Pips)", rv: p1PropTP    },
            { l: "Profit On Live",lv: p1ProfitLive, r: "Loss On Prop",   rv: p1LossProp,  lc: "green", rc: "red"   },
            { l: "Loss On Live",  lv: p1LossLive,   r: "Profit on Prop", rv: p1ProfitProp,lc: "red",   rc: "green" },
          ].map(({ l, lv, r, rv, lc, rc }, i) => (
            <div className="outcomes-row" key={i}>
              <div className="outcomes-cell">
                <span className="oc-name">{l}</span>
                <span className={`oc-val${lc ? " " + lc : ""}`}>{lv}</span>
              </div>
              <div className="outcomes-cell">
                <span className="oc-name">{r}</span>
                <span className={`oc-val${rc ? " " + rc : ""}`}>{rv}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2nd Phase Potential Outcomes */}
      <div className="outcomes-card" style={{ marginTop: 20 }}>
        <div className="outcomes-title outcomes-title-2nd">2nd Phase Potential Outcomes</div>
        <div className="outcomes-table">
          <div className="outcomes-header">
            <div className="outcomes-col-label">LIVE Account</div>
            <div className="outcomes-col-label">PROP Account</div>
          </div>
          {[
            { l: "Volume",        lv: p2LiveVolume, r: "Volume",         rv: p2LiveVolume },
            { l: "Live TP (Pips)",lv: p2LiveTP,     r: "Prop SL (Pips)", rv: p2PropSL    },
            { l: "Live SL (Pips)",lv: p2LiveSL,     r: "Prop TP (Pips)", rv: p2PropTP    },
            { l: "Profit On Live",lv: p2ProfitLive, r: "Loss On Prop",   rv: p2LossProp,  lc: "green", rc: "red"   },
            { l: "Loss On Live",  lv: p2LossLive,   r: "Profit on Prop", rv: p2ProfitProp,lc: "red",   rc: "green" },
          ].map(({ l, lv, r, rv, lc, rc }, i) => (
            <div className="outcomes-row" key={i}>
              <div className="outcomes-cell">
                <span className="oc-name">{l}</span>
                <span className={`oc-val${lc ? " " + lc : ""}`}>{lv}</span>
              </div>
              <div className="outcomes-cell">
                <span className="oc-name">{r}</span>
                <span className={`oc-val${rc ? " " + rc : ""}`}>{rv}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Spread bar */}
        <div className="spread-bar">
          Spread, Commissions, and Swaps: 10%
        </div>

        {/* Cost to get funded bar */}
        <div className="cost-funded-bar">
          Cost To Get Funded: {costToGetFunded ? `$${costToGetFunded}` : "$"}
        </div>
      </div>
    </>
  );

  return (
    <section className="propcal-page">
      <div className="propcal-bg" />

      <div className="propcal-container">
        {/* ════ LEFT ════ */}
        <div className="calculator-left">

          {/* ── Dropdown selector ── */}
          <div className="top-select-wrap" ref={dropdownRef}>
            <button
              className="top-select"
              onClick={() => setDropdownOpen((o) => !o)}
            >
              <span>{activeLabel}</span>
              <span className="top-select-arrow">{dropdownOpen ? "▲" : "▼"}</span>
            </button>

            {dropdownOpen && (
              <div className="dropdown-menu">
                {MODES.map((m) => (
                  <button
                    key={m.key}
                    className={`dropdown-item${active === m.key ? " selected" : ""}`}
                    onClick={() => { setActive(m.key); setDropdownOpen(false); }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── FUNDED ACCOUNT ── */}
          {active === "funded" && (
            <div className="calc-card">
              <div className="gradient-title">Funded Account</div>

              <InputRow label="Account Size" value={form.accountSize} placeholder="Enter Amount"
                onChange={(e) => update("accountSize", e.target.value)}
                onPlus={() => inc("accountSize")} onMinus={() => dec("accountSize")} />

              <InputRow label="Investment" value={form.investment} placeholder="Enter The Investment"
                onChange={(e) => update("investment", e.target.value)}
                onPlus={() => inc("investment")} onMinus={() => dec("investment")} />

              <InputRow label="Split" value={form.split} placeholder="Split in %" suffix="%"
                onChange={(e) => update("split", e.target.value)}
                onPlus={() => inc("split")} onMinus={() => dec("split")} />

              <InputRow label="Max DD" value={form.maxDD} placeholder="Max DD in %" suffix="%"
                onChange={(e) => update("maxDD", e.target.value)}
                onPlus={() => inc("maxDD")} onMinus={() => dec("maxDD")} />

              <div className="scenario-buttons">
                <button
                  className={scenario === 1 ? "scenario active" : "scenario"}
                  onClick={() => setScenario(1)}
                >Win Scenario #1</button>
                <button
                  className={scenario === 2 ? "scenario active pink" : "scenario pink"}
                  onClick={() => setScenario(2)}
                >Win Scenario #2</button>
              </div>

              <div className="result-box">
                <div className="result-title">Win Scenario #{scenario}</div>
                <div className="result-grid">
                  <div>
                    <h4>LIVE Account</h4>
                    <p>Profit On Live <span className="green">${profitOnLive}</span></p>
                  </div>
                  <div>
                    <h4>PROP Account</h4>
                    <p>Loss On <span className="red">{lossOnProp ? `$${lossOnProp}` : "$"}</span></p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── ONE PHASE CHALLENGE ── */}
          {active === "one_phase" && (
            <>
              <div className="calc-card">
                <div className="gradient-title">One Phase Challenge</div>

                <InputRow label="Account Size" value={form.accountSize} placeholder="Enter Amount"
                  onChange={(e) => update("accountSize", e.target.value)}
                  onPlus={() => inc("accountSize")} onMinus={() => dec("accountSize")} />

                <InputRow label="Cost" value={form.cost} placeholder="Enter The Cost"
                  onChange={(e) => update("cost", e.target.value)}
                  onPlus={() => inc("cost")} onMinus={() => dec("cost")} />

                <InputRow label="Max DD" value={form.maxDD} placeholder="Max DD in %" suffix="%"
                  onChange={(e) => update("maxDD", e.target.value)}
                  onPlus={() => inc("maxDD")} onMinus={() => dec("maxDD")} />

                <InputRow label="Target" value={form.target} placeholder="Target in %" suffix="%"
                  onChange={(e) => update("target", e.target.value)}
                  onPlus={() => inc("target")} onMinus={() => dec("target")} />

                <div className="input-row">
                  <label>Trading Mode <span className="help">?</span></label>
                  <input value={form.tradingMode}
                    onChange={(e) => update("tradingMode", e.target.value)}
                    placeholder="" />
                </div>

                <div className="black-result">
                  <span>Required In Live Account</span>
                  <strong>{requiredLive ? `$${requiredLive}` : "$"}</strong>
                  <span className="help">?</span>
                </div>
              </div>

              <OutcomesTable />
            </>
          )}

          {/* ── TWO PHASE CHALLENGE ── */}
          {active === "two_phase" && (
            <>
              <div className="calc-card">
                <div className="gradient-title">Two Phase Challenge</div>

                <InputRow label="Account Size" value={form.accountSize} placeholder="Enter Amount"
                  onChange={(e) => update("accountSize", e.target.value)}
                  onPlus={() => inc("accountSize")} onMinus={() => dec("accountSize")} />

                <InputRow label="Cost" value={form.cost} placeholder="Enter The Cost"
                  onChange={(e) => update("cost", e.target.value)}
                  onPlus={() => inc("cost")} onMinus={() => dec("cost")} />

                <InputRow label="Phase 01 Max DD" value={form.phase1MaxDD} placeholder="Phase 01 Max D" suffix="%"
                  onChange={(e) => update("phase1MaxDD", e.target.value)}
                  onPlus={() => inc("phase1MaxDD")} onMinus={() => dec("phase1MaxDD")} />

                <InputRow label="Phase 01 Target" value={form.phase1Target} placeholder="Phase 01 Target" suffix="%"
                  onChange={(e) => update("phase1Target", e.target.value)}
                  onPlus={() => inc("phase1Target")} onMinus={() => dec("phase1Target")} />

                <InputRow label="Phase 02 Max DD" value={form.phase2MaxDD} placeholder="Phase 02 Max D" suffix="%"
                  onChange={(e) => update("phase2MaxDD", e.target.value)}
                  onPlus={() => inc("phase2MaxDD")} onMinus={() => dec("phase2MaxDD")} />

                <InputRow label="Phase 02 Target" value={form.phase2Target} placeholder="Phase 02 Target" suffix="%"
                  onChange={(e) => update("phase2Target", e.target.value)}
                  onPlus={() => inc("phase2Target")} onMinus={() => dec("phase2Target")} />

                <div className="input-row">
                  <label>Trading Mode <span className="help">?</span></label>
                  <input value={form.tradingMode}
                    onChange={(e) => update("tradingMode", e.target.value)}
                    placeholder="" />
                </div>

                <div className="black-result">
                  <span>Required In Live Account</span>
                  <strong>{twoPhaseRequiredLive ? `$${twoPhaseRequiredLive}` : "$"}</strong>
                  <span className="help">?</span>
                </div>
              </div>

              <TwoPhaseOutcomes />
            </>
          )}

          {/* Switch buttons */}
          <div className="switch-buttons">
            <button onClick={() => setActive("funded")}>Funded Account</button>
            <button onClick={() => setActive("one_phase")}>One Phase Challenge</button>
          </div>
        </div>

        {/* ════ RIGHT ════ */}
        <div className="tips-right">
          <div className="tips-card">
            <h2>Tips &amp; Tricks</h2>
            <p>
              It's recommended to keep more funds in your live account to account for
              high margin requirements and other variable charges such as spread,
              commissions, swaps, and slippage. forexacore will use only the amount of
              funds needed to pass the challenge or recover the cost.
            </p>
          </div>
          <div className="tips-card">
            <p>
              You don't have to wait for the funded account to make profit; you can
              inflate your challenge cost in the forexacore settings by 10%–20% to make
              some extra profit in your live account if the challenge fails.
            </p>
          </div>
          <div className="tips-card">
            <p>
              The funded account calculator assumes that the target is equal to the
              Max DD, but you can set your own target in the forexacore settings after passing.
            </p>
          </div>
          <div className="tips-card">
            <p>
              You must understand the rules of the prop account before you buy it, and
              always ask for clarification if you find any rule ambiguous — the devil
              is in the details.
            </p>
          </div>
          <div className="tips-card why-card">
            <h2>Why <span className="gold-text">forexacore?</span></h2>
            <p>
              forexacore helps you maximize the benefit of your Prop account with the
              minimum possible risk. Join thousands of forexacore traders tackling Prop
              challenges every day.
            </p>
            <button className="get-started-btn">Get Started Now!</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function InputRow({ label, value, placeholder, suffix, onChange, onPlus, onMinus }) {
  return (
    <div className="input-row">
      <label>{label} <span className="help">?</span></label>
      <div className="input-wrap">
        <input value={value} onChange={onChange} placeholder={placeholder} />
        <button type="button" onClick={onPlus}>+</button>
        <button type="button" onClick={onMinus}>-</button>
        {suffix && <span className="suffix">{suffix}</span>}
      </div>
    </div>
  );
}