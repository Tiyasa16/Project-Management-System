import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const data = [
  { name: "Projects", value: 12 },
  { name: "Users", value: 8 },
  { name: "Deployments", value: 5 },
  { name: "Services", value: 6 }
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const PieChartBox = () => {
  return (
    <div style={{ width: 400, marginTop: 40 }}>
      <h3>Dashboard Overview</h3>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default PieChartBox;