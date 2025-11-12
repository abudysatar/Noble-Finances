import Text from "./Text";

const Cards = () => {
  interface CardDetails {
    title: string;
    desc: string;
    img: string;
    text: string[];
  }

  const cardsDetails: CardDetails[] = [
    {
      title: "Tax Preparation & Filing",
      desc: "Accurately prepare and file personal and business tax returns to maximize deductions and ensure compliance.",
      img: "/card1.png",
      text: ["1099 taxes", "Dependents", "Trust Taxes"],
    },
    {
      title: "IRS Audit Assistance",
      desc: "Offer expert guidance and representation to resolve tax audits and disputes with confidence.",
      img: "/card2.png",
      text: ["1099 taxes", "Dependents", "Trust Taxes"],
    },
    {
      title: "Bookkeeping & Accounting",
      desc: "Maintain organized financial records and provide clear reports to support business growth and financial health.",
      img: "/card3.png",
      text: ["1099 taxes", "Dependents", "Trust Taxes"],
    },
  ];

  return (
    <section className="mt-24 px-4 md:px-10 max-w-[1440px] mx-auto">
      <div className="flex flex-col gap-10">
        {cardsDetails.map((card, index) => {
          const isMiddle = index === 1;
          const layoutClass = isMiddle
            ? "md:flex-row-reverse md:ml-0 lg:ml-60"
            : "md:mr-0 lg:mr-60";

          return (
            <div
              key={index}
              className={`
                flex flex-col md:flex-row items-center gap-16 rounded-2xl 
                bg-bgGreen3 text-white py-24 px-6 md:px-10 lg:px-0 ${layoutClass}
              `}
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full max-w-100 mb-6 md:mb-0"
              />
              <div className="flex flex-col gap-6 md:gap-10 md:max-w-96 md:mx-0 ">
                <Text as="h1" size="heading3" className="text-textGreen1">
                  {card.title}
                </Text>
                <Text as="p" size="p" className="text-textGreen2">
                  {card.desc}
                </Text>
                <div className="flex flex-wrap gap-2 mt-4">
                  {card.text.map((item, i) => (
                    <Text
                      key={i}
                      size="p"
                      className="text-textGreen2 rounded-lg font-medium bg-white hover:bg-bgGreen1 p-3"
                    >
                      {item}
                    </Text>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Cards;
