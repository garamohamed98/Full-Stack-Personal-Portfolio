import { FaGift } from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";
import Button from "./Button";

const Pack = ({
  className,
  title,
  description,
  features,
  price,
  currencyPerTime,
  ctButton,
}: {
  className?: string;
  title: string;
  description: string;
  features: string[];
  price: string;
  currencyPerTime: string;
  ctButton: string;
}): React.ReactElement => {
  return (
    <div
      className={
        className +
        " flex flex-col justify-between border border-white rounded-lg h-[550px] p-5"
      }
    >
      <div className="flex flex-col gap-1">
        <div className="flex flex-row gap-2 items-center">
          <FaGift size={20} />
          <h3>{title}</h3>
        </div>
        <p>{description}</p>
      </div>
      <div className="flex flex-col gap-3">
        {features.map((feature, index) => {
          return (
            <div key={index} className="flex flex-row gap-2 items-center">
              <FaCheckCircle size={16} />
              <p className="!mb-0 !opacity-100">{feature}</p>
            </div>
          );
        })}
      </div>
      <div className="flex flex-row items-baseline justify-end">
        <p className="mb-0 !opacity-100 font-[900] !text-[3rem]">{price}</p>
        <p className="mb-0 !opacity-100">{currencyPerTime}</p>
      </div>
      <Button>{ctButton}</Button>
    </div>
  );
};

export default Pack;
