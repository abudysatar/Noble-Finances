import { useState } from "react";
import Text from "./Text";

const Testimonial = () => {
  interface TestimonialCard {
    position: string;
    home: string;
    desc: string;
    img: string;
    name: string;
  }

  const testimonialCards: TestimonialCard[] = [
    {
      position: "Graphic Designer",
      home: "Ontario, Canada",
      desc: "Managing my taxes as a freelancer used to be overwhelming, but Noble Finance made it effortless.”",
      img: "/man1.png",
      name: "Taylor M., 28 years old",
    },
    {
      position: "Commercial Photographer",
      home: "Ontario, Canada",
      desc: "From invoicing to tax prep, Noble Finance has been a game-changer for my freelance business.”",
      img: "/man2.png",
      name: "Markus N., 31 years old",
    },
    {
      position: "Stylist",
      home: "Austin Texas",
      desc: "I used to worry about missing deductions, but with Noble Finance, I know I’m maximizing my savings.”",
      img: "/man3.png",
      name: "Margaret L., 24 years old",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeCard = testimonialCards[activeIndex];

  return (
    <section>
      <div className=" mt-20 px-4 md:px-10">
        <Text
          as="h2"
          size="heading2"
          className="text-textGreen1 text-center mb-12"
        >
          Hear From Our Happy Clients
        </Text>

        <div className="flex flex-col md:flex-row gap-24 ">
          <div className="flex md:flex-col gap-4 md:overflow-hidden overflow-x-scroll">
            {testimonialCards.map((card, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`text-left px-15 py-5 rounded-xl cursor-pointer ${
                  activeIndex === index
                    ? " bg-textGreen1 text-white"
                    : " hover:bg-accentGreen"
                }`}
              >
                <div className="flex flex-col gap-5 px-5 py-5  border-t border-textGreen3">
                  <Text
                    as="h5"
                    size="heading5"
                    className={` text-textGreen2 ${
                      activeIndex === index
                        ? " text-white"
                        : " hover:bg-accentGreen"
                    }`}
                  >
                    {card.position}
                  </Text>
                  <Text
                    size="text"
                    className={` text-textGreen2  ${
                      activeIndex === index
                        ? " text-textGreen4"
                        : " hover:bg-accentGreen"
                    }`}
                  >
                    {card.home}
                  </Text>
                </div>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-12 md:w-2/3 px-10 md:border-l-2 border-textGreen3">
            <Text as={"h4"} size="heading4" className="text-textGreen1">
              {activeCard.desc}
            </Text>
            <div className="flex items-center gap-7">
              <img src={activeCard.img} alt="" />
              <Text as={"text"} size="text" className="text-textGreen1">
                {activeCard.name}
              </Text>
            </div>
          </div>
        </div>
      </div>
      <img
        src="public/Image break section.png"
        alt="img break"
        className="w-full my-20 md:my-24"
      />
    </section>
  );
};

export default Testimonial;
