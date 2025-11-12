import Text from "./Text";

const Philosophy = () => {
  interface CardDetails {
    order: string;
    text: string;
  }

  const Cards: CardDetails[] = [
    {
      order: "01",
      text: "In empowering individuals and small businesses with the knowledge and tools they need to achieve lasting financial confidence.",
    },
    {
      order: "02",
      text: "That personalized, trusted guidance, built on decades of experience, is the foundation of a successful financial partnership.",
    },
    {
      order: "03",
      text: "In simplifying complex financial matters, providing clear, actionable strategies that pave the way for your financial well-being.",
    },
  ];

  return (
    <section className="md:mt-56 mt-20 px-4 md:px-20 text-center">
      <p className="text-bgGreen2 font-medium my-6">Philosophy</p>
      <Text as="h2" size="heading2" className="mb-20 text-textGreen1">
        We believe:
      </Text>

      <div className="flex flex-col text-center justify-center gap-10">
        {Cards.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-10 rounded-3xl bg-bgGreen3 px-10 md:px-28 py-14"
          >
            <Text
              size="p"
              className="text-textGreen1  font-extralight font-serif "
            >
              {item.order}
            </Text>
            <Text as="h4" size="heading4" className="text-textGreen1">
              {item.text}
            </Text>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Philosophy;
