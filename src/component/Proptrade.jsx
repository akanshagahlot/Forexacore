import Image from "next/image";
import "../styles/proptrade.css";

export default function Proptrade() {
  return (
    <section className="hero">
      <div className="content">
        
        {/* LEFT SIDE */}
        <div className="left">
          <h1>
            The forexacoreTrading
            <br />
            Challenge
          </h1>

          <p>
            More than 95% of forexacoretraders fail to pass the verification levels
            required to obtain a funded account. Moreover, trading the prop
            funded account after passing is yet another challenge. Therefore,
            we created a system that will help you do both with minimal risk
            and exponential returns.
          </p>

          <ul>
            <li>Compatible with most forexacorefirms</li>
            <li>Adapts to different trading rules</li>
            <li>Works on both, MetaTrader4 and MetaTrader5</li>
          </ul>

          <button className="start">Get Started</button>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="right">
          <Image
            src="/images/home/funnel.png"
            alt="forexacoretrading challenge funnel"
            width={550}
            height={420}
          />
        </div>

      </div>
    </section>
  );
}