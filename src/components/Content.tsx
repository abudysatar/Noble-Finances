import { Link } from "react-router-dom";
import Text from "./Text";

const Content = () => {
  return (
    <section className="mt-32 px-5 md:px-0">
      <div className="flex flex-col justify-center align-middle text-center gap-11">
        <Text>Services</Text>
        <Text className="text-textGreen1" as={"h1"} size="heading1">
          Let us handle the numbers
          <br /> ,so you can handle your success.
        </Text>
        <Text className="text-textGreen1 " as={"p"} size="p">
          Serving individuals and small businesses since 1987
        </Text>
        <Link
          to="/booking"
          className="text-accentGrey hover:text-bgGreen2 hover:bg-bgGreen1 transition-colors duration-300 ease-in-out  text-label1 rounded-[50px] bg-bgGreen2 px-6 py-3 font-medium w-fit md:mb-0 mx-auto "
        >
          Schedule a call
        </Link>
      </div>
    </section>
  );
};

export default Content;
