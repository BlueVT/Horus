
import { Box, useTheme } from "@mui/material";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sample data for the chart
const data = [
  {
    name: "Library",
    structural: 5,
    environmental: 2,
    behavioral: 1,
    safety_hazards: 3,
  },
  {
    name: "Gym",
    structural: 3,
    environmental: 4,
    behavioral: 5,
    safety_hazards: 2,
  },
  {
    name: "Dormitory",
    structural: 8,
    environmental: 7,
    behavioral: 9,
    safety_hazards: 5,
  },
  {
    name: "Cafeteria",
    structural: 2,
    environmental: 3,
    behavioral: 4,
    safety_hazards: 1,
  },
];

const LineChartComponent = ({ isDashboard = false }: { isDashboard?: boolean }) => {
  const theme = useTheme();

  return (
    <Box sx={{ height: isDashboard ? "280px" : "75vh" }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
          <XAxis
            dataKey="name"
            tick={{ fill: theme.palette.text.secondary }}
            tickSize={5}
            stroke={theme.palette.divider}
          />
          <YAxis
            tick={{ fill: theme.palette.text.secondary }}
            tickSize={5}
            stroke={theme.palette.divider}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme.palette.background.paper,
              borderColor: theme.palette.divider,
              color: theme.palette.text.primary,
            }}
          />
          <Legend
            wrapperStyle={{
              fontSize: 12,
              color: theme.palette.text.primary,
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
          <Line
            type="monotone"
            dataKey="structural"
            stroke="hsl(4, 70%, 50%)"
            activeDot={{ r: 8 }}
          />
          <Line
            type="monotone"
            dataKey="environmental"
            stroke="hsl(205, 70%, 50%)"
            activeDot={{ r: 8 }}
          />
          <Line
            type="monotone"
            dataKey="behavioral"
            stroke="hsl(39, 70%, 50%)"
            activeDot={{ r: 8 }}
          />
          <Line
            type="monotone"
            dataKey="safety_hazards"
            stroke="hsl(179, 70%, 50%)"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default LineChartComponent;
