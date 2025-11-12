import React from "react";
import Text from "./Text";
import { Link } from "react-router-dom";

interface HeroSectionProps {
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
  imageSrc: string;
  imageAlt?: string;
  reverse?: boolean;
  className?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  description,
  buttonText,
  buttonLink,
  imageSrc,
  imageAlt = "Hero Image",
  reverse = false,
  className = "",
}) => {
  return (
    <section
      className={`bg-bgGreen1 h-auto rounded-b-4xl flex items-center justify-center px-4 ${className}`}
    >
      <div
        className={`flex w-[1200px] flex-col ${
          reverse ? "md:flex-row-reverse" : "md:flex-row"
        } mt-36 md:mt-60 items-center justify-between gap-10 md:mb-24`}
      >
        <div
          className={`flex justify-center md:w-[420px] pb-10 md:pb-24 ${
            reverse ? "order-1 md:order-1" : "order-1 md:order-2"
          }`}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full max-w-[400px] object-contain"
          />
        </div>

        <div
          className={`w-auto max-w-[710px] flex flex-col flex-1 text-left ${
            reverse ? "order-2 md:order-2" : "order-2 md:order-1"
          }`}
        >
          <Text className="text-textGreen1 pb-6" as="h1" size="heading1">
            {title}
          </Text>
          <Text className="text-textGreen1" as="p" size="p">
            {description}
          </Text>

          {buttonText && buttonLink && (
            <Link
              to={"/booking"}
              className="text-accentGrey mt-14 text-label1 rounded-[50px] bg-bgGreen2 px-6 py-3 font-medium w-fit md:mb-0 mb-10 md:mx-0 hover:text-bgGreen2 hover:bg-white transition-colors duration-300 ease-in-out"
            >
              {buttonText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
