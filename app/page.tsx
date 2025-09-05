import FontStyleSection from "@/Components/FontStyleSection";
import Navbar from "@/Components/Navbar";
import Slider from "@/Components/Slider";
import HowTo from "../Components/HowTo";
import Faq from "@/Components/Faq";
import SeoSection from "@/Components/SeoSection";
import Footer from "@/Components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Slider />
      <FontStyleSection />
      <HowTo />
      <Faq />
      <SeoSection />
      <Footer />
    </>
  );
}
