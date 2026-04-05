import React from "react";
import { Box } from "@mui/material";
import {
  LineChart,
  Line as RechartsLine,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface IncidentData {
  x: string;
  y: number;
}

interface LineChartData {
  id: string;
  color: string;
  data: IncidentData[];
}

interface LineProps {
  isDashboard?: boolean;
}

// Original series format
const rawData: LineChartData[] = [
  {
    id: "structural",
    color: "#e41a1c",
    data: [
      { x: "Library", y: 5 },
      { x: "Gym", y: 3 },
      { x: "Dormitory", y: 8 },
      { x: "Cafeteria", y: 2 },
    ],
  },
  {
    id: "environmental",
    color: "#377eb8",
    data: [
      { x: "Library", y: 2 },
      { x: "Gym", y: 4 },
      { x: "Dormitory", y: 7 },
      { x: "Cafeteria", y: 3 },
    ],
  },
  {
    id: "behavioral",
    color: "#ff7f00",
    data: [
      { x: "Library", y: 1 },
      { x: "Gym", y: 5 },
      { x: "Dormitory", y: 9 },
      { x: "Cafeteria", y: 4 },
    ],
  },
  {
    id: "safety_hazards",
    color: "#4daf4a",
    data: [
      { x: "Library", y: 3 },
      { x: "Gym", y: 2 },
      { x: "Dormitory", y: 5 },
      { x: "Cafeteria", y: 1 },
    ],
  },
];

// Normalize the data so each location is one object with multiple series keys
const mergedData = rawData[0].data.map((_, i) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const point: any = { x: rawData[0].data[i].x };
  rawData.forEach(series => {
    point[series.id] = series.data[i].y;
  });
  return point;
});

const Line: React.FC<LineProps> = ({ isDashboard = false }) => {
  return (
    <Box sx={{ height: isDashboard ? "280px" : "75vh" }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={mergedData}
          margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="x"
            tickSize={5}
            tickMargin={5}
            angle={0}
            label={{
              value: isDashboard ? "" : "Location",
              position: "bottom",
              offset: 35,
            }}
          />
          <YAxis
            tickSize={5}
            tickMargin={5}
            label={{
              value: isDashboard ? "" : "Count of Incidents",
              position: "left",
              offset: -45,
            }}
          />
          <Tooltip />
          <Legend
            verticalAlign="top"
            align="right"
            height={36}
            wrapperStyle={{
              paddingTop: 10,
              marginRight: 10,
            }}
          />
          {rawData.map((series) => (
            <RechartsLine
              key={series.id}
              type="monotone"
              dataKey={series.id}
              stroke={series.color}
              name={series.id.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              dot={false}
              activeDot={{ r: 8 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default Line;
