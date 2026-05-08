import PropEACalculator from "../../../component/Propcal";
import Navbar from "../../../component/Navbar";
import Footer from "../../../component/Footer";
import PropEAHeader from "../../../component/Propeaheader";

export const metadata = {
  title: "Forex Prop Firm Calculator | Forexacore",
  description:
    "Use the Forexacore calculator for forex prop trading firms, FTMO prop firm challenges, funded forex prop firm accounts, instant funded prop firms, and prop firms with no time limit.",
  keywords: [
    "best prop firms forex",
    "free prop firm challenge",
    "ftmo prop firm",
    "tff prop firm",
    "forex prop trading firms",
    "prop firm ea",
    "prop firms with no time limit",
    "instant funded prop firms",
    "funded forex prop firm",
    "best instant funding prop firms",
    "prop firm instant funding",
    "forex calculator",
    "prop firm calculator",
  ],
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