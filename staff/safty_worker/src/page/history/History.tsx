import { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Select,
  MenuItem,
  TextField,
  IconButton,
} from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTheme } from "@mui/material/styles";

const initialHistoryRows = [
  { id: 1, date: "2025-04-04", time: "14:30", status: "Solved" },
  { id: 2, date: "2025-04-03", time: "12:15", status: "Unsolved" },
  { id: 3, date: "2025-04-02", time: "10:45", status: "Cancel" },
  { id: 4, date: "2025-04-05", time: "09:00", status: "Solved" },
  { id: 5, date: "2025-04-06", time: "15:20", status: "Unsolved" },
  { id: 6, date: "2025-04-07", time: "17:50", status: "Cancel" },
  { id: 7, date: "2025-04-08", time: "08:30", status: "Solved" },
  { id: 8, date: "2025-04-09", time: "11:15", status: "Unsolved" },
  { id: 9, date: "2025-04-10", time: "13:45", status: "Cancel" },
  { id: 10, date: "2025-04-11", time: "16:10", status: "Solved" },
  { id: 11, date: "2025-04-12", time: "18:40", status: "Unsolved" },
  { id: 12, date: "2025-04-13", time: "07:25", status: "Cancel" },
  { id: 13, date: "2025-04-14", time: "20:00", status: "Solved" },
  { id: 14, date: "2025-04-15", time: "22:15", status: "Unsolved" },
  { id: 15, date: "2025-04-16", time: "05:45", status: "Cancel" },
];

const History = () => {
  const [historyRows, setHistoryRows] = useState(initialHistoryRows);
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");

  const theme = useTheme(); // Access the current theme (dark or light mode)

  const filteredRows = useMemo(() => {
    let rows = [...historyRows];

    if (filterStatus !== "All") {
      rows = rows.filter((row) => row.status === filterStatus);
    }

    if (searchTerm) {
      rows = rows.filter(
        (row) =>
          row.date.includes(searchTerm) ||
          row.time.includes(searchTerm) ||
          row.id.toString().includes(searchTerm)
      );
    }

    rows.sort((a, b) => {
      if (sortField === "id") {
        return sortOrder === "asc" ? a.id - b.id : b.id - a.id;
      } else if (sortField === "date") {
        return sortOrder === "asc"
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return sortOrder === "asc"
          ? a.time.localeCompare(b.time)
          : b.time.localeCompare(a.time);
      }
    });

    return rows;
  }, [historyRows, filterStatus, sortField, sortOrder, searchTerm]);

  const handleDelete = (id: number) => {
    setHistoryRows(historyRows.filter((row) => row.id !== id));
  };

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 70,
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
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      align: "center",
      headerAlign: "center",
      renderCell: (params: GridRenderCellParams) => (
        <IconButton color="error" onClick={() => handleDelete(params.row.id)}>
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: theme.palette.background.default,
        color: theme.palette.text.primary,
        minHeight: "100vh",
        p: 3,
      }}
    >
      <Typography variant="h5">Incident History</Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <Select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          sx={{ backgroundColor: theme.palette.background.paper }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Solved">Solved</MenuItem>
          <MenuItem value="Unsolved">Unsolved</MenuItem>
          <MenuItem value="Cancel">Cancelled</MenuItem>
        </Select>

        <Select
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
          sx={{ backgroundColor: theme.palette.background.paper }}
        >
          <MenuItem value="id">ID</MenuItem>
          <MenuItem value="date">Date</MenuItem>
          <MenuItem value="time">Time</MenuItem>
        </Select>

        <Select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          sx={{ backgroundColor: theme.palette.background.paper }}
        >
          <MenuItem value="asc">Ascending</MenuItem>
          <MenuItem value="desc">Descending</MenuItem>
        </Select>

        <TextField
          placeholder="Search by ID, Date, Time"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ backgroundColor: theme.palette.background.paper }}
        />
      </Box>

      <Box sx={{ height: 400, mx: "auto" }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 5 },
            },
          }}
          getRowId={(row: { id: number }) => row.id} // RowId is used here
        />
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Card
          sx={{ width: 250, textAlign: "center", backgroundColor: "#FCBF83" }}
        >
          <CardContent>
            <Typography variant="h6">Total Past Incidents</Typography>
            <Typography variant="h3">{filteredRows.length}</Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default History;
