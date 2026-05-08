import Navbar from "../../component/Navbar";
import SupportHero from "../../component/Supporthero";
import Faq from "../../component/Faq";
import Footer from "../../component/Footer";

export const metadata = {
  title: "Forexacore Support Center | Forex Prop Firm Help",
  description:
    "Get support for forex prop trading firms, FTMO prop firm tools, funded forex prop firm accounts, instant funded prop firms, prop firm EA setup, free prop firm challenges, and prop firms with no time limit at Forexacore.",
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
    "forexacore support",
    "prop firm help",
    "forex trading support",
  ],
};

export default function SupportPage() {
  return (
    <>
      <Navbar />
      <SupportHero />
      <Faq />
      <Footer />
    </>
  );
}