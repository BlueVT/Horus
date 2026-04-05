import React, { useEffect, useState } from 'react';
import IncidentCard from './IncidentCard';
import { fetchReports } from '@/api/reports/fetchReports';
import { voteOnReport } from '@/api/reports/voteOnReport';
import {
  Box,
  Typography,
  useTheme,
  Button,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';


interface Incident {
  id: number;
  title: string;
  description: string;
  reporter_email: string;
  submitted_at: string;
  incident_type: string;
  upvotes: number;
  downvotes: number;
  comment_count: number;
  attachment?: string;
}

const IncidentFeed: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [votedReports, setVotedReports] = useState<Record<number, "upvote" | "downvote" | undefined>>({});
  const theme = useTheme();
  const navigate = useNavigate();

  const loadReports = async () => {
    try {
      const raw = await fetchReports();
      if (typeof raw === 'object' && raw !== null && 'incidents_in_review' in raw && Array.isArray((raw as any).incidents_in_review)) {
        setIncidents((raw as any).incidents_in_review);
      } else {
        console.warn('Unexpected API structure:', raw);
      }
    } catch (err) {
      console.error('Failed to fetch reports:', err);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleVote = async (incidentId: number, voteType: 'upvote' | 'downvote') => {
    try {
      await voteOnReport(incidentId, voteType);
      setVotedReports((prev) => ({ ...prev, [incidentId]: voteType }));
      await loadReports();
    } catch (err) {
      console.error('Failed to vote:', err);
    }
  };

  const getAttachmentType = (attachment?: string) => {
    if (!attachment) return undefined;
    const ext = attachment.split('.').pop()?.toLowerCase();
    if (!ext) return undefined;
    if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(ext)) return "image";
    if (["mp4", "mov", "avi", "webm", "mkv"].includes(ext)) return "video";
    return undefined;
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        padding: '2rem',
        backgroundColor: theme.palette.background.paper,
      }}
    >
      <Typography variant="h4" fontWeight="bold" sx={{ marginBottom: '1.5rem' }}>
        Reports for You
      </Typography>

      {incidents.map((incident) => {
        const voteTotal = (incident.upvotes ?? 0) + (incident.downvotes ?? 0);
        const userVote = votedReports[incident.id];
        const attachmentType = getAttachmentType(incident.attachment);

        return (
          <Box
            key={incident.id}
            sx={{
              borderRadius: '12px',
              p: 2,
              mb: 2,
              backgroundColor: theme.palette.background.default,
              transition: 'background-color 0.2s ease-in-out',
              '&:hover': {
                backgroundColor: theme.palette.action.hover,
              },
            }}
          >
            <Box onClick={() => navigate(`/incident/${incident.id}`)} sx={{ cursor: 'pointer' }}>
              <IncidentCard
                user={incident.reporter_email}
                location={incident.incident_type}
                timestamp={new Date(incident.submitted_at).toLocaleString()}
                description={incident.description}
                media={incident.attachment ?? undefined}
                mediaType={attachmentType}
                likes={voteTotal}
                comments={incident.comment_count ?? 0}
              />
            </Box>

            <Stack direction="row" justifyContent="space-between" alignItems="center" mt={2}>
              <Typography variant="body2">
                👍 {incident.upvotes ?? 0} | 👎 {incident.downvotes ?? 0}
              </Typography>

              <Stack direction="row" spacing={1}>
                <Button
                  size="small"
                  variant={userVote === 'upvote' ? 'contained' : 'outlined'}
                  onClick={() => handleVote(incident.id, 'upvote')}
                >
                  Upvote
                </Button>
                <Button
                  size="small"
                  variant={userVote === 'downvote' ? 'contained' : 'outlined'}
                  color="error"
                  onClick={() => handleVote(incident.id, 'downvote')}
                >
                  Downvote
                </Button>
              </Stack>
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
};

export default IncidentFeed;

