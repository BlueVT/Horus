import React from "react";
import { Paper, Stack, Typography, useTheme, Card, CardContent } from "@mui/material";

const Row3: React.FC = () => {
  const theme = useTheme();

  // Placeholder counts (replace with actual data if needed)
  const pendingCount = 5;
  const solvedCount = 12;
  const cancelCount = 10;
  const totalIncidents = 27;

  return (
    <Stack gap={1.5} direction={"row"} flexWrap={"wrap"} mt={1.4}>
      {/* Pending Tasks */}
      <Paper sx={{ flexGrow: 1, minWidth: "400px", width: "25%" }}>
        <Typography
          color={theme.palette.secondary.main}
          variant="h6"
          fontWeight="600"
          sx={{ padding: "30px 30px 0 30px" }}
        >
          Pending Tasks
        </Typography>
        <Card
          sx={{
            width: "90%",
            textAlign: "center",
            backgroundColor: "#2196F3",
            color: "#fff",
            mx: "auto",
            mt: 2,
          }}
        >
          <CardContent>
            <Typography variant="h6">Pending</Typography>
            <Typography variant="h4">{pendingCount}</Typography>
          </CardContent>
        </Card>
      </Paper>

      {/* Solved Incidents */}
      <Paper sx={{ flexGrow: 1, minWidth: "400px", width: "25%" }}>
        <Typography
          color={theme.palette.secondary.main}
          variant="h6"
          fontWeight="600"
          sx={{ padding: "30px 30px 0 30px" }}
        >
          Solved Incidents
        </Typography>
        <Card
          sx={{
            width: "90%",
            textAlign: "center",
            backgroundColor: "#4CAF50",
            color: "#fff",
            mx: "auto",
            mt: 2,
          }}
        >
          <CardContent>
            <Typography variant="h6">Solved</Typography>
            <Typography variant="h4">{solvedCount}</Typography>
          </CardContent>
        </Card>
      </Paper>

      {/* Cancelled Incidents */}
      <Paper sx={{ flexGrow: 1, minWidth: "400px", width: "25%" }}>
        <Typography
          color={theme.palette.secondary.main}
          variant="h6"
          fontWeight="600"
          sx={{ padding: "30px 30px 0 30px" }}
        >
          Cancelled Incidents
        </Typography>
        <Card
          sx={{
            width: "90%",
            textAlign: "center",
            backgroundColor: "#F44336",
            color: "#fff",
            mx: "auto",
            mt: 2,
          }}
        >
          <CardContent>
            <Typography variant="h6">Cancelled</Typography>
            <Typography variant="h4">{cancelCount}</Typography>
          </CardContent>
        </Card>
      </Paper>

      {/* Total Incidents */}
      <Paper sx={{ flexGrow: 1, minWidth: "400px", width: "25%" }}>
        <Typography
          color={theme.palette.secondary.main}
          variant="h6"
          fontWeight="600"
          sx={{ padding: "30px 30px 0 30px" }}
        >
          Total Incidents
        </Typography>
        <Card
          sx={{
            width: "90%",
            textAlign: "center",
            backgroundColor: "#FCBF83",
            color: "#fff",
            mx: "auto",
            mt: 2,
          }}
        >
          <CardContent>
            <Typography variant="h6">Incidents</Typography>
            <Typography variant="h4">{totalIncidents}</Typography>
          </CardContent>
        </Card>
      </Paper>
    </Stack>
  );
};

export default Row3;
