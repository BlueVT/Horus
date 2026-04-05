
import { Box } from "@mui/material";
import Line from "./line"
import Header from "../../components/Header";

const LineChart = () => {
  return (
    <Box>
      <Header title="Line Chart" subTitle="Simple Line Chart" />

      {/* The Line component will render the chart here */}
      <Line />
    </Box>
  );
};

export default LineChart;
