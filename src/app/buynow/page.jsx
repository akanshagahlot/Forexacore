import Navbar from "../../component/Navbar";
import BuyNow from "../../component/Buynow";
import Footer from "../../component/Footer";
import DrawsTable from "../../component/Drawtable";

export const metadata = {
  title: "Buy Now | PropEA",
  description: "Select your preferred PropEA Plan and get started today.",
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