// AssignedTask.tsx

import React, { useState, useMemo } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  Card,
  CardContent,
  SelectChangeEvent,
} from "@mui/material";
import Header from "../../components/Header";

type StatusType = "Solved" | "pending" | "Cancel";

interface RowData {
  id: number;
  date: string;
  time: string;
  status: StatusType;
}

const initialRows: RowData[] = [
  { id: 1, date: "2025-04-04", time: "14:30", status: "Solved" },
  { id: 2, date: "2025-04-03", time: "12:15", status: "pending" },
  { id: 3, date: "2025-04-02", time: "10:45", status: "Cancel" },
  { id: 4, date: "2025-04-05", time: "09:00", status: "Solved" },
  { id: 5, date: "2025-04-06", time: "15:20", status: "pending" },
  { id: 6, date: "2025-04-07", time: "17:50", status: "Cancel" },
  { id: 7, date: "2025-04-08", time: "08:30", status: "Solved" },
  { id: 8, date: "2025-04-09", time: "11:15", status: "pending" },
  { id: 9, date: "2025-04-10", time: "13:45", status: "Cancel" },
  { id: 10, date: "2025-04-11", time: "16:10", status: "Solved" },
  { id: 11, date: "2025-04-12", time: "18:40", status: "pending" },
  { id: 12, date: "2025-04-13", time: "07:25", status: "Cancel" },
  { id: 13, date: "2025-04-14", time: "20:00", status: "Solved" },
  { id: 14, date: "2025-04-15", time: "22:15", status: "pending" },
  { id: 15, date: "2025-04-16", time: "05:45", status: "Cancel" },
];

const statusColors: Record<StatusType, string> = {
  Solved: "#4CAF50",
  pending: "#2196F3",
  Cancel: "#F44336",
};

const AssignedTask: React.FC = () => {
  const [rows, setRows] = useState<RowData[]>(initialRows);

  const summary = useMemo(() => {
    return {
      solved: rows.filter((row) => row.status === "Solved").length,
      pending: rows.filter((row) => row.status === "pending").length,
      canceled: rows.filter((row) => row.status === "Cancel").length,
      total: rows.length,
    };
  }, [rows]);

  const handleStatusChange = (id: number, newStatus: StatusType) => {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === id ? { ...row, status: newStatus } : row
      )
    );
  };

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 50,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "time",
      headerName: "Time",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => {
        const row = params.row as RowData;

        return (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
            }}
          >
            <Select
              value={row.status}
              onChange={(e: SelectChangeEvent<StatusType>) =>
                handleStatusChange(row.id, e.target.value as StatusType)
              }
              sx={{
                width: "120px",
                backgroundColor: statusColors[row.status],
                color: "#fff",
                fontWeight: "bold",
                borderRadius: "5px",
                textAlign: "center",
                "& .MuiSelect-select": {
                  display: "flex",
                  justifyContent: "center",
                  padding: "10px",
                },
              }}
            >
              <MenuItem
                value="Solved"
                sx={{
                  backgroundColor: "#4CAF50",
                  color: "#fff",
                  "&:hover": { backgroundColor: "#388E3C" },
                }}
              >
                Solved
              </MenuItem>
              <MenuItem
                value="pending"
                sx={{
                  backgroundColor: "#2196F3",
                  color: "#fff",
                  "&:hover": { backgroundColor: "#1976D2" },
                }}
              >
                pending
              </MenuItem>
              <MenuItem
                value="Cancel"
                sx={{
                  backgroundColor: "#F44336",
                  color: "#fff",
                  "&:hover": { backgroundColor: "#D32F2F" },
                }}
              >
                Cancel
              </MenuItem>
            </Select>
          </Box>
        );
      },
    },
  ];

  return (
    <Box>
      <Header title="Incident Reports" subTitle="Manage Incident Status" />

      <Box sx={{ display: "flex", justifyContent: "space-around", my: 2 }}>
        <Card
          sx={{
            width: 150,
            textAlign: "center",
            backgroundColor: "#4CAF50",
            color: "#fff",
          }}
        >
          <CardContent>
            <Typography variant="h6">Solved</Typography>
            <Typography variant="h4">{summary.solved}</Typography>
          </CardContent>
        </Card>
        <Card
          sx={{
            width: 150,
            textAlign: "center",
            backgroundColor: "#2196F3",
            color: "#fff",
          }}
        >
          <CardContent>
            <Typography variant="h6">pending</Typography>
            <Typography variant="h4">{summary.pending}</Typography>
          </CardContent>
        </Card>
        <Card
          sx={{
            width: 150,
            textAlign: "center",
            backgroundColor: "#F44336",
            color: "#fff",
          }}
        >
          <CardContent>
            <Typography variant="h6">Cancelled</Typography>
            <Typography variant="h4">{summary.canceled}</Typography>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ height: 400, mx: "auto" }}>
        <DataGrid rows={rows} columns={columns} />
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Card
          sx={{
            width: 250,
            textAlign: "center",
            backgroundColor: "#FCBF83",
            color: "#000",
            fontWeight: "bold",
          }}
        >
          <CardContent>
            <Typography variant="h6">Total Incidents</Typography>
            <Typography variant="h3">{summary.total}</Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default AssignedTask;
