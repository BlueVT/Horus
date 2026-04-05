import React, { useEffect, useState } from "react";
import {
  Box,
  Chip,
  List,
  ListItem,
  Paper,
  Typography,
  Divider,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import { useParams } from "react-router-dom";
import axios from "@/api/axios";
import MiniIncidentMap from "./MiniIncidentMap";


interface Comment {
  id: number;
  user_id: number;
  comment: string;
  timestamp: string;
  edited_at: string | null;
}

interface Votes {
  upvotes: number;
  downvotes: number;
}

interface Incident {
  id: number;
  title: string;
  description: string;
  incident_type: string;
  severity: string;
  location: any;
  status: string;
  is_anonymous: boolean;
  submitted_at: string;
  updated_at: string;
  comments: Comment[];
  credibility_score: number;
  serious_score: number;
  votes: Votes;
  reporter: string;
  handler: string | null;
  attachment?: string; 
}


const IncidentDetails: React.FC = () => {
  const { incidentId } = useParams();
  const [incident, setIncident] = useState<Incident | null>(null);
  const [error, setError] = useState("");
  const [newComment, setNewComment] = useState("");

  const loadIncident = async () => {
    if (!incidentId) return;
    try {
      const response = await axios.get<Incident>(`/api/report/report_detail/${incidentId}/`);
      setIncident(response.data);
    } catch (err: any) {
      console.error("Failed to fetch incident:", err);
      setError(err.response?.data?.error || "Unable to load incident details.");
    }
  };

  useEffect(() => {
    loadIncident();
  }, [incidentId]);

  const handleVote = async (voteType: "upvote" | "downvote") => {
    try {
      await axios.post(`/api/report/vote_report/${incidentId}/`, { vote_type: voteType });
      loadIncident(); // refresh after vote
    } catch (err) {
      console.error("Vote failed:", err);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await axios.post(`/api/report/add_comment/${incidentId}/`, { comment: newComment });
      setNewComment("");
      loadIncident(); // refresh comments
    } catch (err) {
      console.error("Failed to add comment:", err);
    }
  };

  if (error) return <Typography color="error">Error: {error}</Typography>;
  if (!incident) return <Typography>Loading incident details...</Typography>;

  return (
    <Box p={4} sx={{ maxWidth: 900, mx: "auto" }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2, mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          {incident.title}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
          <Chip label={`Status: ${incident.status}`} color={
            incident.status === "Resolved"
              ? "success"
              : incident.status === "In Progress"
              ? "warning"
              : "info"
          } />
          <Chip label={`Severity: ${incident.severity}`} />
          <Chip label={`Type: ${incident.incident_type}`} />
          <Chip label={`Submitted: ${new Date(incident.submitted_at).toLocaleString()}`} />
          <Chip label={`Location: ${incident.location?.description || "N/A"}`} />
          <Chip label={`Reporter: ${incident.reporter}`} />
          {incident.handler && <Chip label={`Handler: ${incident.handler}`} />}
        </Stack>

        <Divider />

        <Typography variant="body1" mt={2}>
          {incident.description}
        </Typography>
      </Paper>

      {incident.attachment && (
  <Box mb={4}>
    <Typography variant="h6" fontWeight="medium" gutterBottom>
      Attachment
    </Typography>
    <Box
      component="img"
      src={incident.attachment.startsWith('http') ? incident.attachment : `http://localhost:8000${incident.attachment}`}
      alt="Attachment"
      sx={{
        width: '100%',
        maxWidth: '600px',
        height: 'auto',
        borderRadius: 2,
        mx: 'auto',
        display: 'block',
      }}
    />
  </Box>
)}

      {incident.location?.y && incident.location?.x && (incident.location.x !== 0 || incident.location.y !== 0) ? (
  <Box mb={4}>
    <Typography variant="h6" fontWeight="medium" gutterBottom>
      Location Preview
    </Typography>
    <MiniIncidentMap
      lat={incident.location.y}
      lng={incident.location.x}
      label={incident.location.description}
    />
  </Box>
) : (
  <Box mb={4}>
    <Typography variant="h6" fontWeight="medium" gutterBottom>
      Location Preview
    </Typography>
    <Typography color="text.secondary">Location unavailable</Typography>
  </Box>
)}


      {/* Metrics + Voting */}
      <Paper elevation={1} sx={{ p: 2, borderRadius: 2, mb: 4 }}>
        <Typography variant="h6" fontWeight="medium" gutterBottom>
          Metrics
        </Typography>
        <Stack direction="row" spacing={3} alignItems="center">
          <Chip label={`Credibility: ${incident.credibility_score}`} />
          <Chip label={`Seriousness: ${incident.serious_score}`} />
          <Typography variant="body2">
            👍 {incident.votes.upvotes} | 👎 {incident.votes.downvotes}
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small" onClick={() => handleVote("upvote")}>
              Upvote
            </Button>
            <Button variant="outlined" size="small" color="error" onClick={() => handleVote("downvote")}>
              Downvote
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {/* Comments */}
      <Paper elevation={1} sx={{ p: 2, borderRadius: 2 }}>
        <Typography variant="h6" fontWeight="medium" gutterBottom>
          Comments
        </Typography>
        <List>
          {(incident.comments ?? []).length === 0 ? (
            <ListItem>No comments yet.</ListItem>
          ) : (
            incident.comments.map((comment, index) => (
              <ListItem key={index}>
                <Box>
                  <Typography variant="body2">
                    {comment.comment}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(comment.timestamp).toLocaleString()}
                  </Typography>
                </Box>
              </ListItem>
            ))
          )}
        </List>

        {/* Add new comment */}
        <Box mt={2} display="flex" gap={2}>
          <TextField
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            size="small"
            fullWidth
          />
          <Button variant="contained" onClick={handleAddComment}>
            Post
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default IncidentDetails;
