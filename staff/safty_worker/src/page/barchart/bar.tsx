import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Box, useTheme } from "@mui/material";

// Define the data structure type
interface IncidentData {
  month: string;
  reported: number;
  resolved: number;
  pending: number;
}

// Sample incident data
const data: IncidentData[] = [
  { month: "January", reported: 15, resolved: 10, pending: 5 },
  { month: "February", reported: 18, resolved: 12, pending: 6 },
  { month: "March", reported: 20, resolved: 15, pending: 5 },
  { month: "April", reported: 25, resolved: 20, pending: 5 },
];

// Component props
interface BarProps {
  isDashboard?: boolean;
}

const BarGraph: React.FC<BarProps> = ({ isDashboard = false }) => {
  const theme = useTheme();

  return (
    <Box sx={{ height: isDashboard ? 300 : "75vh", width: "100%" }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 50, right: 30, left: 20, bottom: 50 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            label={{
              value: isDashboard ? "" : "Month",
              position: "insideBottom",
              offset: -5,
              style: { fill: theme.palette.text.primary },
            }}
            tick={{ fill: theme.palette.text.primary }}
          />
          <YAxis
            label={{
              value: isDashboard ? "" : "Incidents",
              angle: -90,
              position: "insideLeft",
              offset: 0,
              style: { fill: theme.palette.text.primary },
            }}
            tick={{ fill: theme.palette.text.primary }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme.palette.background.paper,
              color: theme.palette.text.primary,
              border: "none",
            }}
          />
          <Legend />
          <Bar dataKey="reported" fill="#8884d8" name="Reported" />
          <Bar dataKey="resolved" fill="#4CAF50" name="Resolved" />
          <Bar dataKey="pending" fill="#FF9800" name="Pending" />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default BarGraph;
