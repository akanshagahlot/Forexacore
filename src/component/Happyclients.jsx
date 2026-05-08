import "../styles/happyclients.css";

const reviews = [
  {
    text: "I'm thrilled with the results I've seen using Forexacore. It's made my trading journey smoother and more profitable.",
    name: "John",
    country: "United States",
    flag: "/images/home/flags/united.png",
  },

  {
    text: "Trading with Forexacore has been a revelation. It's minimized my risk exposure and maximized my returns, providing a winning formula.",
    name: "Fatima",
    country: "Saudi Arabia",
    flag: "/images/home/flags/sa.png",
  },

  {
    text: "I've tried various trading tools, but Forexacore is on a whole new level. It's a reliable solution for serious traders.",
    name: "Luca",
    country: "Italy",
    flag: "/images/home/flags/it.png",
  },

  {
    text: "I used to worry about market fluctuations, but with Forexacore, I've learned to manage risk effectively while achieving outstanding returns.",
    name: "David",
    country: "Australia",
    flag: "/images/home/flags/au.png",
  },

  {
    text: "Forexacore's solution is like having a financial mentor by your side. It's a game-changer for anyone looking to trade with reduced risk.",
    name: "Maria",
    country: "Spain",
    flag: "/images/home/flags/sp.png",
  },

  {
    text: "Forexacore has completely transformed my trading experience. I'm now trading with more confidence and seeing higher returns.",
    name: "Sarah",
    country: "Canada",
    flag: "/images/home/flags/ca.png",
  },
];

export default function HappyClients() {
  return (
    <section className="happy-section">

      <div className="happy-heading">

        <h2 className="mainHeading">
          Meet our Happy Forexacore Clients
        </h2>

        <div className="trustpilot">
          <span className="trust-star">★</span>
          <span>Trustpilot</span>
        </div>

      </div>

      <div className="slider-wrapper">

        <div className="slider-track">

          {[...reviews, ...reviews].map((review, index) => (

            <div className="review-card" key={index}>

              <div className="card-top">
                <span className="quote">"</span>
                <span className="stars">★★★★★</span>
              </div>

              <p className="review-text">
                {review.text}
              </p>

              <div className="client-info">

                <div className="flag">
                  <img
                    src={review.flag}
                    alt={review.country}
                    width={56}
                    height={56}
                    style={{
                      width: "56px",
                      height: "56px",
                      objectFit: "cover",
                      borderRadius: "50%",
                    }}
                  />
                </div>

                <div>
                  <h4>{review.name}</h4>
                  <p>▥ {review.country}</p>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}