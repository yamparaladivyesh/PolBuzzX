import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Positive", value: 68 },
  { name: "Negative", value: 21 },
  { name: "Neutral", value: 11 },
];

const COLORS = [
  "#22c55e",
  "#ef4444",
  "#facc15",
];

function DonutChartBox() {
  return (
    <div className="chart-wrapper">

      <ResponsiveContainer
        width="100%"
        height={220}
      >

        <PieChart>

          <Pie
            data={data}
            innerRadius={70}
            outerRadius={90}
            dataKey="value"
            stroke="none"
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
              />

            ))}

          </Pie>

        </PieChart>

      </ResponsiveContainer>

      <div className="chart-center">

        <h2>68%</h2>

        <p>Positive</p>

      </div>

    </div>
  );
}

export default DonutChartBox;