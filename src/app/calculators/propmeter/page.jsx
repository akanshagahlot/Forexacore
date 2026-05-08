import Navbar from "../../../component/Navbar";
import Footer from "../../../component/Footer";

import Propmeter from "../../../component/Propmeter";
import PropMeterHeader from "../../../component/Propmeterheader";

export const metadata = {
  title: "Forexacore Meter | Best Forex Prop Firm Challenge Analyzer",
  description:
    "Use the Forexacore Meter to analyze forex prop trading firms, FTMO prop firm challenges, instant funded prop firms, funded forex prop firm accounts, prop firm EA compatibility, and prop firms with no time limit.",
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
    "forex prop meter",
    "prop firm challenge analyzer",
    "forexacore meter",
  ],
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