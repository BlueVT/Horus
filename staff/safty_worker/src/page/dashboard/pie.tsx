import React from "react";
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import { Box, useTheme } from "@mui/material";

// Sample data
const data = [
  { name: "Structural", value: 100 },
  { name: "Environmental", value: 80 },
  { name: "Behavioral", value: 140 },
  { name: "Safety Hazards", value: 90 },
];

const COLORS = [
  "#FFB72B", // Structural
  "#FF4C4C", // Environmental
  "#45A9FF", // Behavioral
  "#4CAF50", // Safety Hazards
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
            nameKey="name"
            outerRadius={isDashboard ? "60%" : "80%"}
            innerRadius={isDashboard ? "50%" : "30%"}
            paddingAngle={5}
            startAngle={90}
            endAngle={-270}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: theme.palette.background.paper, color: theme.palette.text.primary }} />
          {!isDashboard && (
            <Legend
              align="center"
              verticalAlign="bottom"
              height={36}
              wrapperStyle={{
                fontSize: "12px",
                color: theme.palette.text.primary,
              }}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default PieChartComponent;
