import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Chip,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { fetchMyReports, MyReport } from "@/api/reports/fetchMyReports";

const IncidentTracking: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [reports, setReports] = useState<MyReport[]>([]);
  const [error, setError] = useState("");

  console.log("Reports:", reports);

  useEffect(() => {
    const loadReports = async () => {
      try {
        const data = await fetchMyReports();
        setReports(data);
      } catch (err: any) {
        console.error("Error fetching reports:", err);
        setError("Could not load reports.");
      }
    };

    loadReports();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return theme.palette.success.light;
      case "In Progress":
        return theme.palette.warning.light;
      case "Pending":
      default:
        return theme.palette.info.light;
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        p: 4,
      }}
    >
      <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
        My Reports
      </Typography>

      {error && (
        <Typography color="error" align="center" mb={2}>
          {error}
        </Typography>
      )}

      <Paper elevation={3} sx={{ maxWidth: 800, mx: "auto", p: 3, borderRadius: "12px" }}>
        {reports.map((report, index) => (
          <Box
            key={report.id}
            onClick={() => navigate(`/incident/${report.id}`)}
            sx={{
              p: 2,
              mb: index !== reports.length - 1 ? 2 : 0,
              borderRadius: "8px",
              transition: "background-color 0.2s",
              cursor: "pointer",
              "&:hover": {
                backgroundColor: theme.palette.mode === "light" ? "#f5f5f5" : theme.palette.grey[800],
              },
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              {report.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={1}>
              {new Date(report.submitted_at).toLocaleDateString()}
            </Typography>
            <Chip
              label={report.status}
              sx={{
                backgroundColor: getStatusColor(report.status),
                color: theme.palette.mode === "light" ? "#333" : "#000",
                fontWeight: "medium",
              }}
            />
            {index !== reports.length - 1 && <Divider sx={{ mt: 2 }} />}
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default IncidentTracking;
