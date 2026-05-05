import PropEACalculator from "../../../component/Propcal";
import Navbar from "../../../component/Navbar";
import Footer from "../../../component/Footer";
import PropEAHeader from "../../../component/Propeaheader";

export const metadata = {
  title: "PropEA Calculator | Pass Prop Firm Challenges",
  description:
    "Use the PropEA calculator to find the required live account balance, volumes, TP/SL levels, and potential outcomes for your prop firm challenge.",
};

export default function CalculatorPage() {
  return (
    <>
      <Navbar />
      <PropEAHeader />
      <PropEACalculator />
      <Footer />
    </>
  );
}