"use client";
import "../styles/pricing.css";

const CheckIcon = () => (
  <span className="check-icon">
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="13" fill="#1E8A8F" />
      <path
        d="M7 13.5l4 4 8-8"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

const InfoIcon = () => (
  <span className="pricing-info-icon">?</span>
);

const plans = [
  {
    name: "Tester",
    highlight: false,
    licDuration: "1 Month",
    mt4mt5: true,
    multiChallenge: true,
    extraTime: "1 Week",
    liveSupport: true,
    installGuide: true,
    freeUpdates: true,
    price: "$159",
    priceHighlight: false,
  },
  {
    name: "Starter",
    highlight: false,
    licDuration: "3 Months",
    mt4mt5: true,
    multiChallenge: true,
    extraTime: "2 Weeks",
    liveSupport: true,
    installGuide: true,
    freeUpdates: true,
    price: "$399",
    priceHighlight: false,
  },
  {
    name: "Advanced",
    highlight: true,
    licDuration: "6 Months",
    mt4mt5: true,
    multiChallenge: true,
    extraTime: "2 Weeks",
    liveSupport: true,
    installGuide: true,
    freeUpdates: true,
    price: "$499",
    priceHighlight: true,
  },
  {
    name: "Ultimate",
    highlight: false,
    licDuration: "12 Months",
    mt4mt5: true,
    multiChallenge: true,
    extraTime: "2 Weeks",
    liveSupport: true,
    installGuide: true,
    freeUpdates: true,
    price: "$749",
    priceHighlight: false,
  },
];

const rows = [
  {
    label: "License Duration",
    info: false,
    render: (plan) => <span className="cell-text">{plan.licDuration}</span>,
  },
  {
    label: "MT4 & MT5 Versions",
    info: true,
    render: (plan) => plan.mt4mt5 ? <CheckIcon /> : null,
  },
  {
    label: "Multiple Challenges",
    info: true,
    render: (plan) => plan.multiChallenge ? <CheckIcon /> : null,
  },
  {
    label: "Extra Time",
    info: true,
    render: (plan) => <span className="cell-text">{plan.extraTime}</span>,
  },
  {
    label: "Live Support",
    info: true,
    render: (plan) => plan.liveSupport ? <CheckIcon /> : null,
  },
  {
    label: "Installation Guide",
    info: true,
    render: (plan) => plan.installGuide ? <CheckIcon /> : null,
  },
  {
    label: "Free Updates",
    info: true,
    render: (plan) => plan.freeUpdates ? <CheckIcon /> : null,
  },
  {
    label: "Price",
    info: true,
    render: (plan) => (
      <span className={`price-cell${plan.priceHighlight ? " price-highlight" : ""}`}>
        {plan.price}
      </span>
    ),
  },
];

export default function Pricing() {
  return (
    <div className="pricing-page">
      <div className="pricing-bg-dots" aria-hidden="true" />

      <div className="pricing-container">
        <br />
        <br />
        <br />
        <div className="pricing-header">
          <h1 className="pricing-title">A Plan for Every Budget</h1>
          <p className="pricing-subtitle">
            Are you in Forexacore for a quick ride or for the long term? Choose a plan that suits your strategy and budget.
          </p>
        </div>

        <div className="pricing-table-wrapper">
          <table className="pricing-table">
            <thead>
              <tr>
                <th className="th-feature">Features</th>
                {plans.map((plan) => (
                  <th
                    key={plan.name}
                    className={`th-plan${plan.highlight ? " th-plan--highlight" : ""}`}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr
                  key={ri}
                  className={`pricing-row${ri === rows.length - 1 ? " pricing-row--price" : ""}`}
                >
                  <td className="td-label">
                    {row.label}
                    {row.info && <InfoIcon />}
                  </td>
                  {plans.map((plan) => (
                    <td
                      key={plan.name}
                      className={`td-cell${plan.highlight ? " td-cell--highlight" : ""}`}
                    >
                      {row.render(plan)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td />
                {plans.map((plan) => (
                  <td
                    key={plan.name}
                    className={`td-cta${plan.highlight ? " td-cta--highlight" : ""}`}
                  >
                    <button
                      className={`get-started-btn${plan.highlight ? " get-started-btn--highlight" : ""}`}
                    >
                      Get Started
                    </button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}