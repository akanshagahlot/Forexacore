import Navbar from "../../component/Navbar";
import BuyNow from "../../component/Buynow";
import Footer from "../../component/Footer";
import DrawsTable from "../../component/Drawtable";

export const metadata = {
  title: "Buy Forex Prop Firm Plans | Forexacore",
  description:
    "Buy Forexacore prop firm plans with instant funding options, free prop firm challenge access, FTMO prop firm alternatives, funded forex prop firm solutions, and prop firms with no time limit.",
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
  ],
};

export default function BuyNowPage() {
  return (
    <>
      <Navbar />
      <main>
        <BuyNow />
        <DrawsTable />
      </main>
      <Footer />
    </>
  );
}