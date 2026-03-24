"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

interface Expense {
  _id: string;
  amount: number;
  category: string;
}

interface Props {
  expenses: Expense[];
}

const COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#14b8a6",
];

export default function ExpenseChart({ expenses }: Props) {

  const data = Object.values(
    expenses.reduce((acc: any, exp) => {

      if (!acc[exp.category]) {
        acc[exp.category] = {
          name: exp.category,
          value: 0
        };
      }

      acc[exp.category].value += Number(exp.amount);

      return acc;

    }, {})
  );

  return (
    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-lg font-semibold mb-4">
        Gastos por Categoría
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
          >

            {data.map((entry: any, index: number) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}