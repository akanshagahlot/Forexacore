import Pricing from "../../component/Pricing";
import Client from "../../component/Happyclients";
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";
import PricingFAQ from "../../component/PricingFAQ";
import DrawsTable from "../../component/Drawtable";

export const metadata = {
  title: "Forex Prop Firm Pricing Plans | Forexacore",
  description:
    "Explore Forexacore pricing plans for forex prop trading firms, FTMO prop firm alternatives, instant funded prop firms, funded forex prop firm accounts, free prop firm challenge tools, and prop firms with no time limit.",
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
    "forex prop firm pricing",
    "funded trading plans",
    "forexacore pricing",
  ],
};

export default function PropPricing() {
  return (
    <>
      <Navbar />
      <Pricing />
      <PricingFAQ />
      <Client />
      <DrawsTable />
      <Footer />
    </>
  );
}