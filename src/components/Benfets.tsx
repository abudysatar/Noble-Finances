import Text from "./Text";

const Benfets = () => {
  interface BenfetCard {
    icon: string;
    text: string;
    parg: string;
    desc: string;
  }

  const benfetCards: BenfetCard[] = [
    {
      icon: "/icon1.png",
      text: "For Freelancers",
      parg: "Simplicity & Control",
      desc: "Stay in charge of your income with seamless expense tracking, automated deductions, and smart tax strategies—so you can focus on doing what you love.",
    },
    {
      icon: "/icon2.png",
      text: "For Families",
      parg: "Stability & Security",
      desc: "From budgeting tools to tax-saving insights, we help you plan for the future, maximize refunds, and keep your household finances running smoothly.",
    },
    {
      icon: "/icon3.png",
      text: "For Small Businesses",
      parg: "Growth & Freedom",
      desc: "Effortless bookkeeping, payroll solutions, and expert-backed tax support—so you can spend less time on finances and more time scaling your business.",
    },
  ];

  return (
    <section className="mt-20 px-4 md:px-10">
      {/* Header */}
      <div className="grid md:grid-cols-2">
        <Text as="h2" size="heading2" className="text-textGreen1 mb-4">
          Smart Finance for Everyone
        </Text>
        <Text size="p" className="text-textGreen1">
          At Noble Finance, we believe that financial confidence should be
          accessible to everyone—whether you’re a solo entrepreneur, managing a
          growing family, or running a small business.
        </Text>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-3">
        {benfetCards.map((card, i) => (
          <div
            key={i}
            className=" flex flex-col gap-7 items-start text-left px-12 py-5 bg-white
    border-divderGreen1 border-t-2     
    md:border-t-2 md:border-l-0         
    lg:border-t-0 lg:border-l-2          
  "
          >
            <img src={card.icon} alt={card.text} className="w-7 h-7 mb-4" />
            <Text as="h4" size="heading4" className="text-textGreen1 mb-2">
              {card.text}
            </Text>
            <Text as="h4" size="p" className=" text-textGreen1">
              {card.parg}
            </Text>
            <Text size="p" className="text-textGreen1">
              {card.desc}
            </Text>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benfets;
