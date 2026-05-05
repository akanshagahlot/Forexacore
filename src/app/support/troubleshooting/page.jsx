import Navbar from "../../../component/Navbar";
import Login from "../../../component/Login";
import Footer from "../../../component/Footer";

export const metadata = {
  title: "Troubleshooting | PropEA",
  description: "Troubleshooting support for PropEA users",
};

export default function TroubleshootingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Login />
      </main>
      <Footer />
    </>
  );
}