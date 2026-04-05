import React from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

interface PieData {
  id: string;
  label?: string;
  value: number;
  color?: string;
}

interface CardProps {
  icon: React.ReactNode;
  title: string;
  subTitle: string;
  increase: string;
  data: PieData[];
  scheme: string; // E.g., 'schemeCategory10' or custom
}

const colorSchemes: { [key: string]: string[] } = {
  set1: [
    "#e41a1c", "#377eb8", "#4daf4a",
    "#984ea3", "#ff7f00", "#ffff33",
    "#a65628", "#f781bf", "#999999"
  ],
  pastel1: [
    "#fbb4ae", "#b3cde3", "#ccebc5",
    "#decbe4", "#fed9a6", "#ffffcc",
    "#e5d8bd", "#fddaec", "#f2f2f2"
  ],
  // Add more as needed
};

const Card: React.FC<CardProps> = ({
  icon,
  title,
  subTitle,
  increase,
  data,
  scheme,
}) => {
  const colors = colorSchemes[scheme] || colorSchemes["set1"];

  return (
    <Paper
      sx={{
        flexGrow: 1,
        minWidth: "333px",
        p: 1.5,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Stack gap={1}>
        {icon}
        <Typography variant="body2" sx={{ fontSize: "13px" }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ fontSize: "13px" }}>
          {subTitle}
        </Typography>
      </Stack>

      <Stack alignItems={"center"}>
        <Box height={"70px"} width={"87px"}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="label"
                cx="50%"
                cy="50%"
                innerRadius={25}
                outerRadius={35}
                paddingAngle={5}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Box>
        <Typography variant="body2">{increase}</Typography>
      </Stack>
    </Paper>
  );
};

export default Card;
