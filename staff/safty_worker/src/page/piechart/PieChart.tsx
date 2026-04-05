import React from "react";
import { Box } from "@mui/material";
import Header from "../../components/Header";
import Pie from "./pie"; // Assuming Pie is the component for the pie chart

const PieChart: React.FC = () => {
  return (
    <Box>
      <Header
        title="Incident Distribution by Category"
        subTitle="Percentage breakdown of different incident types"
      />
      <Pie />
    </Box>
  );
};

export default PieChart;
