import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import UploadSection from "../components/sections/UploadSection";
import ExtractionOptions from "../components/sections/ExtractionOptions";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <UploadSection />
      <ExtractionOptions />
    </>
  );
}

export default Home;