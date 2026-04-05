import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Box, useTheme } from "@mui/material";

interface IncidentData {
  month: string;
  reported: number;
  resolved: number;
  pending: number;
}

const data: IncidentData[] = [
  { month: "January", reported: 15, resolved: 10, pending: 5 },
  { month: "February", reported: 18, resolved: 12, pending: 6 },
  { month: "March", reported: 20, resolved: 15, pending: 5 },
  { month: "April", reported: 25, resolved: 20, pending: 5 },
];

interface BarProps {
  isDashboard?: boolean;
}

const IncidentBarChart: React.FC<BarProps> = ({ isDashboard = false }) => {
  const theme = useTheme();

  return (
    <Box sx={{ height: isDashboard ? 300 : "75vh", width: "100%" }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 50, right: 30, left: 20, bottom: 50 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
          <XAxis dataKey="month" tick={{ fill: theme.palette.text.primary }} />
          <YAxis tick={{ fill: theme.palette.text.primary }} />
          <Tooltip
            contentStyle={{
              backgroundColor: theme.palette.background.default,
              color: theme.palette.text.primary,
              fontSize: 12,
              border: "1px solid " + theme.palette.divider,
            }}
          />
          <Legend wrapperStyle={{ color: theme.palette.text.primary }} />
          <Bar dataKey="reported" fill="#FF9800" name="Reported" />
          <Bar dataKey="resolved" fill="#4CAF50" name="Resolved" />
          <Bar dataKey="pending" fill="#2196F3" name="Pending" />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default IncidentBarChart;
