import Pricing from "../../component/Pricing";
import Client from "../../component/Happyclients";
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";
import PricingFAQ from "../../component/PricingFAQ";
import DrawsTable from "../../component/Drawtable";



export const metadata = {
  title: "Prop pricing| Pass Prop Firm Challenges",
  description:
    "Use the PropEA calculator to find the required live account balance, volumes, TP/SL levels, and potential outcomes for your prop firm challenge.",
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