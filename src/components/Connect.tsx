import { Link } from "react-router-dom";
import Text from "./Text";

const Connect = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 mt-28 mb-20 gap-10 md:gap-17 px-4 md:px-20 items-center">
      <img
        src="/calc.png"
        alt="calculator"
        className="w-full h-auto object-contain order-1 md:order-2"
      />

      <div className="flex flex-col justify-center text-center  gap-6 md:gap-24 order-2 md:order-1">
        <Text as="h2" size="heading2" className="text-textGreen1 px-2 md:px-0">
          Say goodbye to taxes of the past
        </Text>
        <Link
          to="/booking"
          className="text-white text-label1 rounded-[50px] bg-bgGreen2 px-8 py-6 mx-auto md:mx-auto font-medium 
             hover:text-textGreen1 hover:bg-bgGreen3 transition-colors duration-300 ease-in-out "
        >
          Connect with our experts
        </Link>
      </div>
    </section>
  );
};

export default Connect;
