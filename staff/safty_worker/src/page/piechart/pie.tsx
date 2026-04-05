import React from "react";
import { Box, useTheme } from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Sample data for the pie chart
const data = [
  {
    id: "Structural",
    label: "Structural",
    value: 100,
    color: "hsl(34, 70%, 50%)",
  },
  {
    id: "Environmental",
    label: "Environmental",
    value: 80,
    color: "hsl(12, 70%, 50%)",
  },
  {
    id: "Behavioral",
    label: "Behavioral",
    value: 140,
    color: "hsl(205, 70%, 50%)",
  },
  {
    id: "Safety Hazards",
    label: "Safety Hazards",
    value: 90,
    color: "hsl(88, 70%, 50%)",
  },
];

interface PieProps {
  isDashboard?: boolean;
}

const PieChartComponent: React.FC<PieProps> = ({ isDashboard = false }) => {
  const theme = useTheme();

  return (
    <Box sx={{ height: isDashboard ? "200px" : "75vh" }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            cx="50%"
            cy="50%"
            innerRadius={isDashboard ? "80%" : "50%"}
            outerRadius="90%"
            paddingAngle={5}
            startAngle={90}
            endAngle={-270}
            cornerRadius={10}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.primary,
            }}
          />
          {isDashboard ? null : (
            <Legend
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ paddingTop: 20 }}
              iconType="circle"
              iconSize={10}
              layout="horizontal"
              formatter={(value) => <span style={{ color: theme.palette.text.primary }}>{value}</span>}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default PieChartComponent;
