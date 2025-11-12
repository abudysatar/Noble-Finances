import Cards from "@/components/Cards";
import Content from "@/components/Content";
import Benfets from "@/components/Benfets";
import Testimonial from "@/components/Testimonial";
import Cta from "@/components/Cta";
import HeroSection from "../components/Hero";

const Home = () => {
  return (
    <div className="">
      <HeroSection
        title="Financial Clarity You Can Trust"
        description="Trusted financial guidance for every stage of life and business since 1987"
        buttonText="Book an appointment"
        buttonLink="#"
        imageSrc="./Global.png"
        className="bg-bgGreen1"
      />
      <Content />
      <Cards />
      <Testimonial />
      <Benfets />
      <Cta />
    </div>
  );
};

export default Home;
