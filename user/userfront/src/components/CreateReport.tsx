import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitReport } from "@/api/reports/submitReport";
import axios from "@/api/axios";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon (Leaflet weirdness)
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

function LocationPicker({ setX, setY }: { setX: (val: number) => void; setY: (val: number) => void }) {
  useMapEvents({
    click(e) {
      setX(e.latlng.lng);
      setY(e.latlng.lat);
    },
  });
  return null;
}

const CreateReport: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [incidentType, setIncidentType] = useState("security");
  const [file, setFile] = useState<File | null>(null);
  const [xCoord, setXCoord] = useState<number | null>(null);
  const [yCoord, setYCoord] = useState<number | null>(null);
  const navigate = useNavigate();
  const theme = useTheme();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    const formData = new FormData();
    formData.append("title", title || "Untitled Report");
    formData.append("description", description);
    formData.append("incident_type", incidentType);
    formData.append("severity", "low");            
  
    if (xCoord !== null && yCoord !== null) {
      formData.append("location", JSON.stringify({ x: xCoord, y: yCoord, description: "" }));
    } else {
      formData.append("location", JSON.stringify({ x: 0, y: 0, description: "" }));
    }
  
    formData.append("is_anonymous", "false");
  
    if (file) {
      formData.append("attachment", file);
    }
  
    try {
      const responseRaw = await submitReport(formData);
      const response = responseRaw as {
        ai_accepted?: string;
        ai_feedback?: string;
        ai_confidence?: number;
      };
    
      if ("ai_accepted" in response) {
        if (response.ai_accepted === "rejected") {
          alert(`❌ AI Verification failed: ${response.ai_feedback || "No reason provided."}`);
          return; 
        }
    
        if (response.ai_accepted === "accepted") {
          console.log("✅ AI verification passed.");
        } else {
          console.warn("⚠️ AI verification unavailable or malformed.");
          if (response.ai_feedback) {
            alert(response.ai_feedback);
          }
        }
      }
    
      console.log("Report submitted:", response);
      navigate("/feed", { replace: true });
    } catch (error) {
      console.error("Error submitting report:", error);
    }
  };
  
  
  
  

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleAutoComplete = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);

    try {
      interface AutoCompleteResponse {
        status: string;
        auto_filled_title: string;
        auto_filled_description: string;
        suggested_type: string;
      }
      
      const response = await axios.post<AutoCompleteResponse>("/api/ai/ai/auto-complete/", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.data.status === "accepted") {
        setTitle(response.data.auto_filled_title);
        setDescription(response.data.auto_filled_description);
        setIncidentType(response.data.suggested_type);
      }
    } catch (err) {
      console.error("AI autocomplete failed:", err);
      alert("AI autocomplete failed or image rejected.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 600,
          p: 4,
          borderRadius: "12px",
        }}
      >
        <Typography variant="h5" align="center" sx={{ fontWeight: "bold", mb: 3 }}>
          Create Report
        </Typography>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <TextField
            label="Title"
            fullWidth
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <TextField
            label="Describe the incident"
            multiline
            rows={5}
            variant="outlined"
            fullWidth
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            style={{ fontSize: "0.95rem" }}
          />

          {file && (
            <Button
              variant="outlined"
              onClick={handleAutoComplete}
              sx={{ fontWeight: "bold" }}
            >
              Use AI Autocomplete
            </Button>
          )}

          <Typography variant="h6" fontWeight="medium">
            Select Incident Location
          </Typography>

          <MapContainer
            center={[30.8117, 28.9298]}
            zoom={2}
            style={{ height: "300px", width: "100%", borderRadius: "8px" }}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationPicker setX={setXCoord} setY={setYCoord} />
            {xCoord !== null && yCoord !== null && (
              <Marker position={[yCoord, xCoord]} />
            )}
          </MapContainer>

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              backgroundColor: theme.palette.mode === "light" ? "black" : "#fff",
              color: theme.palette.mode === "light" ? "#fff" : "#000",
              "&:hover": {
                backgroundColor: theme.palette.mode === "light" ? "#333" : "#f1f1f1",
              },
              fontWeight: "bold",
            }}
          >
            Submit Report
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default CreateReport;
