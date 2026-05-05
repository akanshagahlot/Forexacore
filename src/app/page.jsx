import Navbar from "../component/Navbar";
import HeroSection from "../component/Herosection";
import HowItSteps from "../component/Howitsteps";
import HowItWorks from "../component/Howitworks";
import Proptrade from "../component/Proptrade";
import Wegot from "../component/Wegot";
import HappyClients from "../component/Happyclients";
import ProfReview from "../component/Profreview.jsx";
import Plan from "../component/Plan";
import Faq from "../component/Faq";
import Story from "../component/Story.jsx";
import Footer from "../component/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HowItSteps />
        <HowItWorks />
        <Proptrade />
        <Wegot />
        <HappyClients />
        <ProfReview />
        <Plan />
        <Faq />
        <Story />
      </main>
      <Footer />
    </>
  );
}