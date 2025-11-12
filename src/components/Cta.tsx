import { Link } from "react-router-dom";
import Text from "./Text";

const Cta = () => {
  return (
    <section className="mb-40 mt-20">
      <div className=" px-4 md:px-10 flex flex-col-reverse md:flex-row items-stretch justify-center gap-8">
        <div className="bg-bgGreen2 rounded-2xl md:flex-1 flex flex-col justify-center gap-8 p-10 md:p-14">
          <Text as="h3" size="heading3" className="text-white">
            A custom built plan for you
          </Text>
          <Text as={"p"} className="text-white ">
            At Noble Finances, we believe that tax filing should be seamless,
            accurate, and stress-free. Our approach is centered on three key
            pillars: simplicity, accuracy, and security.
          </Text>

          <div className="flex justify-start">
            <button className="px-3 py-3 bg-white text-textGreen1 font-medium rounded-full hover:bg-bgGreen1 transition-all duration-300 cursor-pointer">
              Learn More
            </button>
          </div>
        </div>

        <div className="rounded-2xl md:flex-1 flex items-center justify-center bg-white ">
          <img
            className="w-full h-full object-cover rounded-2xl"
            src="/cta.png"
            alt="CTA"
          />
        </div>
      </div>
      <div className="mt-44 px-4 md:px-10 mx-auto flex flex-col text-center align-middle justify-center ">
        <Text as={"h2"} size="heading2" className="text-bgGreen2">
          We believe that tax filing should be seamless, accurate, and
          stress-free. Get started with Noble Finance today!
        </Text>
        <Link
          to="booking"
          className="text-accentGrey hover:text-bgGreen2 hover:bg-bgGreen1 transition-colors duration-300 ease-in-out mt-14 text-label1 rounded-[50px] bg-bgGreen2 px-6 py-3 font-medium w-fit md:mb-0 mb-10 mx-auto"
        >
          Connect with our experts
        </Link>
      </div>
    </section>
  );
};

export default Cta;
