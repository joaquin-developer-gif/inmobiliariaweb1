import HeroSection from "@/components/HeroSection";
import PropertyGrid from "@/components/PropertyGrid";
import AboutUs from "@/components/AboutUs";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="relative z-10 overflow-x-hidden">
        <PropertyGrid />
        <AboutUs />
      </div>
    </>
  );
}
