import React from "react";
import { Box, Typography, useTheme } from "@mui/material";

interface IncidentCardProps {
  user: string;
  location: string;
  timestamp: string;
  description: string;
  media?: string | null;
  mediaType?: "image" | "video";
  likes: number;
  comments: number;
}

const IncidentCard: React.FC<IncidentCardProps> = ({
  user,
  location,
  timestamp,
  description,
  media,
  mediaType,
  likes,
  comments,
}) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        backgroundColor:
          theme.palette.mode === "light"
            ? theme.palette.grey[50]
            : theme.palette.grey[900],
        borderRadius: "12px",
        padding: "1.5rem",
        marginBottom: "1.5rem",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        color: "text.primary",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <Box>
          <Typography variant="subtitle1" fontWeight="bold" marginBottom={0.3}>
            {user}
          </Typography>
          <Typography variant="body2" color="text.secondary" margin={0}>
            {location}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" margin={0}>
          {timestamp}
        </Typography>
      </Box>

      {/* Media */}
      {media && mediaType === "image" && (
        <Box
          component="img"
          src={media}
          alt="incident"
          sx={{
            display: "block",
            margin: "0 auto 1rem auto",
            width: "80%",
            maxWidth: "300px",
            height: "auto",
            maxHeight: "200px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      )}
      {media && mediaType === "video" && (
        <Box
          component="video"
          src={media}
          controls
          muted
          sx={{
            display: "block",
            margin: "0 auto 1rem auto",
            width: "80%",
            maxWidth: "300px",
            height: "auto",
            maxHeight: "200px",
            borderRadius: "8px",
            objectFit: "cover",
          }}
        />
      )}

      {/* Description */}
      <Typography variant="body1" marginBottom="1rem">
        {description}
      </Typography>

      {/* Stats */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.9rem",
          color: "text.secondary",
        }}
      >
        <span>⬆️ {likes} Votes</span>
        <span>💬 {comments} Comments</span>
      </Box>
    </Box>
  );
};

export default IncidentCard;
