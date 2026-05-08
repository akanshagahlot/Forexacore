import Navbar from "../../../component/Navbar";
import License from "../../../component/License";
import Footer from "../../../component/Footer";

export const metadata = {
  title: "Forexacore License Management | Forex Prop Firm Tools",
  description:
    "Manage your Forexacore licenses for forex prop trading firms, FTMO prop firm tools, funded forex prop firm accounts, instant funded prop firms, prop firm EA access, and prop firms with no time limit.",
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
    "forexacore license",
    "prop firm tools",
    "forex trading license",
  ],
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