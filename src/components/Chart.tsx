import { FC } from "react";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import { formatToUSD } from "../helpers/currency.helper";

const COLORS = ["#FF8042", "#00C49F"];

interface IChart {
  totalIncome: number;
  totalExpense: number;
}

interface IData {
  value: number;
  name: string;
}

const Chart: FC<IChart> = ({ totalIncome, totalExpense }) => {
  const data = new Array<IData>(
    {
      value: totalExpense,
      name: "Expense",
    },
    {
      value: totalIncome,
      name: "Income",
    }
  );

  return (
    <div className='flex justify-center'>
      <PieChart width={240} height={240}>
        <Pie
          data={data}
          cx={"50%"}
          cy={"50%"}
          innerRadius={60}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={totalIncome && totalExpense ? 2 : 0}
          isAnimationActive={false}
          dataKey="value"
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Legend />
        <Tooltip formatter={(value) => formatToUSD.format(Number(value))} />
      </PieChart>
    </div>
  );
};

export default Chart;
