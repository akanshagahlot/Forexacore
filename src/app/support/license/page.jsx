import Navbar from "../../../component/Navbar";
import License from "../../../component/License";
import Footer from "../../../component/Footer";

export const metadata = {
  title: "License Management | PropEA",
  description: "Manage and re-assign your PropEA licenses",
};

export default function LicensePage() {
  return (
    <>
      <Navbar />
      <main>
        <License />
      </main>
      <Footer />
    </>
  );
}