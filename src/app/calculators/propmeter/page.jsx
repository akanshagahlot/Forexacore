
import Navbar from "../../../component/Navbar";
import Footer from "../../../component/Footer";

import Propmeter from "../../../component/Propmeter";
import PropMeterHeader from "../../../component/Propmeterheader";

export const metadata = {
  title: "PropEA Calculator | Pass Prop Firm Challenges",
  description:
    "Use the PropEA calculator to find the required live account balance, volumes, TP/SL levels, and potential outcomes for your prop firm challenge.",
};

export default function CalculatorPage() {
  return (
    <>
      <Navbar />
      <PropMeterHeader />
      <Propmeter />
      
      <Footer />
    </>
  );
}