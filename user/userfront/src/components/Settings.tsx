import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Paper,
  Switch,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "@/api/users/auth/login/logoutUser";
import { updateUser } from "@/api/users/profile/updateUser";
import { changePassword } from "@/api/users/profile/changePassword";
import { deleteUser } from "@/api/users/profile/deleteUser";
import { getUserProfile } from "@/api/users/profile/getUserProfile";

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [name, setName] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const theme = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = await getUserProfile();
        setName(user.email || "");
      } catch (err) {
        console.error("Error loading user profile:", err);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (name.trim()) {
        await updateUser({
          name,
          profilePicture: profilePicture || undefined,
        });
        alert("Name updated!");
      }

      if (oldPassword && newPassword) {
        await changePassword(oldPassword, newPassword);
        alert("Password changed!");
      }

      if (profilePicture) {
        const formData = new FormData();
        formData.append("profile_picture", profilePicture);

        await fetch("http://localhost:8000/api/users/update/", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
          body: formData,
        });

        alert("Profile picture updated!");
      }

      navigate("/profile");
    } catch (err: any) {
      console.error("Update failed:", err);
      alert("An error occurred while saving settings.");
    }
  };

  const handleDelete = async () => {
    const confirm = window.confirm("Are you sure you want to delete your account? This cannot be undone.");
    if (!confirm) return;

    try {
      await deleteUser();
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      navigate("/signup");
    } catch (err) {
      console.error("Account deletion failed:", err);
      alert("Failed to delete account.");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary", p: 4 }}>
      <Typography variant="h4" textAlign="center" fontWeight="bold" mb={4}>
        User Settings
      </Typography>

      <Paper elevation={3} sx={{ maxWidth: 600, mx: "auto", p: 4, borderRadius: "12px" }}>
        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="body1">Enable Notifications</Typography>
            <Switch checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
          </Box>

          <TextField label="Update Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
          <TextField label="Old Password" type="password" fullWidth value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} />
          <TextField label="New Password" type="password" fullWidth value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />

          {/* Profile Picture Upload */}
          <Box>
            <Typography variant="subtitle1" gutterBottom>Update Profile Picture</Typography>
            <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePicture(e.target.files[0]);
    }
  }}
/>
          </Box>

          <Box display="flex" justifyContent="space-between">
            <Button type="submit" variant="contained" sx={{ backgroundColor: theme.palette.mode === "light" ? "black" : "white", color: theme.palette.mode === "light" ? "white" : "black", px: 4 }}>
              Save Settings
            </Button>
            <Button type="button" variant="contained" color="secondary" onClick={() => navigate("/profile")} sx={{ px: 4 }}>
              Cancel
            </Button>
          </Box>

          <Box mt={3} textAlign="center">
            <Button variant="outlined" color="info" onClick={async () => {
              try {
                await logoutUser();
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                navigate("/login");
              } catch (err) {
                console.error("Logout failed:", err);
              }
            }}>
              Logout
            </Button>
          </Box>

          <Box mt={2} textAlign="center">
            <Button variant="outlined" color="error" onClick={handleDelete}>
              Delete Account
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default Settings;
