import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { fetchReports } from "@/api/reports/fetchReports";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";


import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface Incident {
  id: number;
  title: string;
  description: string;
  location: { x: number; y: number }; 
  severity: string;
  incident_type: string;
}

const IncidentMap: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    const loadReports = async () => {
      try {
        const data: any = await fetchReports();
        if (
          typeof data === "object" &&
          data !== null &&
          "incidents_in_review" in data &&
          Array.isArray(data.incidents_in_review)
        ) {
          setIncidents(data.incidents_in_review);
        } else {
          setError("Unexpected API structure");
        }
      } catch (err) {
        setError("Failed to load incidents.");
        console.error(err);
      }
    };

    loadReports();
  }, []);

  return (
    <Box sx={{ height: "90vh", width: "100%", p: 2 }}>
      <Typography variant="h4" mb={2} textAlign="center">
        Incident Map
      </Typography>

      {error && (
        <Typography color="error" align="center">
          {error}
        </Typography>
      )}

      <MapContainer
        center={[30.8117, 28.9298]}
        zoom={14}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {incidents.map((incident) => {
          const { x, y } = incident.location || {};
          if (typeof x !== "number" || typeof y !== "number") return null;

          return (
            <Marker key={incident.id} position={[x, y]}>
              <Popup>
  <Typography variant="subtitle1" fontWeight="bold">
    {incident.title}
  </Typography>
  <Typography variant="body2" gutterBottom>
    {incident.incident_type} — Severity: {incident.severity}
  </Typography>
  <button
    style={{
      background: "#1976d2",
      color: "white",
      border: "none",
      padding: "6px 12px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "0.85rem"
    }}
    onClick={() => navigate(`/incident/${incident.id}`)}
  >
    View
  </button>
</Popup>

            </Marker>
          );
        })}
      </MapContainer>
    </Box>
  );
};

export default IncidentMap;
