import Connect from "@/components/Connect";
import HeroSection from "@/components/Hero";
import HowWorks from "@/components/HowWorks";
import Philosophy from "@/components/Philosophy";

const Service = () => {
  return (
    <div>
      <HeroSection
        title="Your Financial Journey, Clearly Defined"
        description="Trusted financial guidance for every stage of life and business since 1987"
        buttonText="Book an appointment"
        buttonLink="/booking"
        imageSrc="./laptop.png"
        className="bg-white"
      />
      <HowWorks />
      <Philosophy />
      <Connect />
    </div>
  );
};

export default Service;
