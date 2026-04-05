import React from "react";
import { Box } from "@mui/material";
import Header from "../../components/Header";
import Bar from "./bar";

const BarChart: React.FC = () => {
  return (
    <Box>
      <Header
        title="Incident History"
        subTitle="Incident status by month on campus"
      />
      <Bar />
    </Box>
  );
};

export default BarChart;
