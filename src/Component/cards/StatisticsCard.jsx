import { TrendingUp } from "lucide-react";

const StatisticsCard = ({
  number,
  suffix,
  title,
  icon: Icon = TrendingUp,
}) => {
  return (
    <div className="group rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 transition group-hover:bg-blue-600">

        <Icon
          size={30}
          className="text-blue-600 transition group-hover:text-white"
        />

      </div>

      <h3 className="mt-6 text-4xl font-bold text-blue-600">
        {number}
        {suffix}
      </h3>

      <p className="mt-3 text-lg text-gray-600">
        {title}
      </p>

    </div>
  );
};

export default StatisticsCard;