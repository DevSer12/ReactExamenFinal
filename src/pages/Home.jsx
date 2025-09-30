import Carousel from "../components/sections/home/Carousel";
import AboutSection from "../components/sections/home/AboutSection";

export default function Home() {
  return (
    <div className="home-page">
      <Carousel />
      <AboutSection />
    </div>
  );
}
