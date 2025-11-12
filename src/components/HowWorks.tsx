import Text from "./Text";

const HowWorks = () => {
  interface CardDetails {
    order: string;
    title: string;
    desc: string;
    img: string;
  }

  const worksCards: CardDetails[] = [
    {
      order: "1",
      title: "Our tax advisors write you a plan",
      desc: "Accurately prepare and file personal and business tax returns to maximize deductions and ensure compliance.",
      img: "/pencils.png",
    },
    {
      order: "2",
      title: "Onboard us to your finances",
      desc: "Accurately prepare and file personal and business tax returns to maximize deductions and ensure compliance.",
      img: "/money.png",
    },
    {
      order: "3",
      title: "We solve the rest",
      desc: "Maintain organized financial records and provide clear reports to support business growth and financial health.",
      img: "/cube.png",
    },
  ];

  return (
    <section className="mt-20">
      <img
        src="/Image break service.png"
        alt="break"
        className="w-full h-auto object-contain"
      />

      <div className="text-bgGreen2 mt-32 flex flex-col gap-7 px-6 md:px-20">
        <p>How it works</p>
        <Text as={"h2"} size="heading2">
          A simple onboarding
        </Text>
        <p>Serving individuals and small businesses since 1987</p>
      </div>
      <div className="md:mt-32 mt-20 flex flex-col gap-10 px-6 md:px-20">
        {worksCards.map((item, index) => (
          <div
            key={index}
            className="flex flex-col lg:flex-row gap-4 lg:gap-50"
          >
            <Text
              as="h1"
              size="heading1"
              className="text-textGreen1 font-extralight text-[6rem] lg:text-[11rem] leading-none lg:mx-0 md:mx-20  "
            >
              {item.order}
            </Text>

            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-16 mt-4 md:mx-20 ">
              <div className="flex flex-col gap-4 lg:gap-7">
                <Text as="h3" size="heading3" className="text-textGreen1">
                  {item.title}
                </Text>
                <Text as="p" size="p" className="text-textGreen1">
                  {item.desc}
                </Text>
              </div>
              <img
                src={item.img}
                alt={item.title}
                className="object-contain mb-4 lg:mb-0 "
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowWorks;
