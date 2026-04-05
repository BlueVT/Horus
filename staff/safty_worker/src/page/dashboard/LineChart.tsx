import React from "react";
import { Box } from "@mui/material";

import Header from "../../components/Header";
import Line from "./line";

const LineChart: React.FC = () => {
  return (
    <Box>
      <Header title="Line Chart" subTitle="Simple Line Chart" />
      <Line />
    </Box>
  );
};

export default LineChart;
