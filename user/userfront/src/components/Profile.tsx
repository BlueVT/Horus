import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Paper,
  Typography,
  CircularProgress,
} from "@mui/material";
import { getUserProfile } from "@/api/users/profile/getUserProfile";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getUserProfile();
        setProfile(data);
      } catch (err) {
        console.error("Failed to load user profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        p: 3,
      }}
    >
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight="bold"
        mb={4}
      >
        Profile
      </Typography>

      <Paper
        elevation={3}
        sx={{
          maxWidth: 600,
          mx: "auto",
          p: 3,
          borderRadius: "12px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Avatar
  src={profile.profile_picture || undefined}
  alt={profile.email}
  sx={{ width: 100, height: 100, mr: 2 }}
/>

          <Box>
            <Typography variant="h5" fontWeight="bold" mb={0.5}>
              {profile.email}
            </Typography>
          </Box>
        </Box>

        {profile.bio && (
          <Typography mb={2}>{profile.bio}</Typography>
        )}

        <Box textAlign="center" mt={3}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/tracking")}
            sx={{ mr: 2, px: 3 }}
          >
            My Reports
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#c05700",
              color: "white",
              "&:hover": {
                backgroundColor: "#a74900",
              },
              px: 3,
            }}
            onClick={() => navigate("/settings")}
          >
            User Settings
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Profile;
