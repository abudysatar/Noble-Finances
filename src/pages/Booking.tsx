import Text from "@/components/Text";

const Booking = () => {
  return (
    <section className="bg-bgGreen3 pb-20 mt-36">
      <div className="md:p-20 p-4 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        <img src="/clock.png" alt="clock" className="w-full h-auto" />

        <div className="flex flex-col justify-center gap-6">
          <Text as="h2" className="text-textGreen1" size="heading2">
            Book an <br /> appointment now
          </Text>

          <Text as="p" className="text-textGreen1">
            Serving individuals and small businesses since 1987
          </Text>

          <div className="flex justify-start mt-7">
            <a
              href="#"
              className="text-white hover:text-bgGreen2 hover:bg-bgGreen1 transition-colors duration-300 ease-in-out text-label1 rounded-[50px] bg-bgGreen2 px-6 py-3 font-medium"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
