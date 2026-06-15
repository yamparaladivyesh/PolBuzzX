import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { day: "Jun 1", tweets: 12000 },
  { day: "Jun 2", tweets: 24000 },
  { day: "Jun 3", tweets: 18000 },
  { day: "Jun 4", tweets: 32000 },
  { day: "Jun 5", tweets: 28000 },
  { day: "Jun 6", tweets: 41000 },
  { day: "Jun 7", tweets: 36000 },
];

function LineChartBox() {
  return (

    <ResponsiveContainer
      width="100%"
      height={220}
    >

      <LineChart data={data}>

        <XAxis
          dataKey="day"
          stroke="#94a3b8"
        />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="tweets"
          stroke="#8b5cf6"
          strokeWidth={3}
          dot={false}
        />

      </LineChart>

    </ResponsiveContainer>
  );
}

export default LineChartBox;