import Navbar from "../../component/Navbar";
import AffiliateBenefits from "../../component/AffiliateBenefits";
import AffiliatePage from "../../component/Affiliatepage";
import Footer from "../../component/Footer";


export default function Page() {
  return (
    <>
      <Navbar />
      
      <AffiliatePage />
      <AffiliateBenefits />
      <Footer />
    </>
  );
}