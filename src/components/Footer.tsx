import { Link } from "react-router-dom";
import Text from "./Text";

const Footer = () => {
  return (
    <footer className="bg-bgGreen2">
      <div className="flex flex-col justify-between md:justify-start md:flex-row md:items-start px-6 md:px-10 py-8 gap-10 md:gap-70">
        <div className="flex flex-col justify-between gap-10 md:gap-30">
          <Link to={"/"}>
            {" "}
            <Text as="h3" size="heading3" className="text-white">
              Noble Finances
            </Text>
          </Link>

          <div className="hidden md:block">
            <Text size="text" className="text-white leading-relaxed">
              Financial Clarity You Can Trust
              <br />
              Trusted financial guidance for every stage of life and business
              since 1987
            </Text>
          </div>
        </div>

        <div className="flex flex-col md:gap-30 gap-10">
          <div className="flex items-center justify-start md:justify-end gap-5">
            <Link
              className="text-white font-medium hover:text-textGreen4"
              to="/service"
            >
              Services
            </Link>
            <Link
              className="text-textGreen1 hover:text-bgGreen2 hover:bg-bgGreen1 transition-colors duration-300 ease-in-out rounded-[50px] bg-white px-5 py-2 font-medium whitespace-nowrap"
              to="booking"
            >
              Book An Appointment
            </Link>
          </div>

          <div className="md:hidden">
            <Text size="text" className="text-white leading-relaxed mt-6">
              Financial Clarity You Can Trust
              <br />
              Trusted financial guidance for every stage of life and business
              since 1987
            </Text>
          </div>

          <div className="flex justify-between items-center text-white text-sm mt-6 md:mt-3">
            <Text size="text" className="text-white">
              © 2025 All Rights Reserved
            </Text>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
