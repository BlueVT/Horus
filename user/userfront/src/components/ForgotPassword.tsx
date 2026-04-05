import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Link,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "@/api/axios";
import Logo from "./logo.png";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleResetPassword = async () => {
    if (!email) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      const response = await axios.post<{ message: string }>(
        "/api/users/reset-password/",
        { email }
      );
      setMessage(
        response.data.message ||
        "Password reset link has been sent to your email."
      );
    } catch (error: any) {
      const msg =
        error.response?.data?.message || "Failed to send reset email.";
      setMessage(msg);
    }
  };

  const handleBackToLogin = () => {
    navigate("/login");
  };

  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => setMessage(""), 5000);
      return () => clearTimeout(timeout);
    }
  }, [message]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F8D6B7",
        padding: "2rem",
      }}
    >
      {/* Logo above the white box */}
      <img
        src={Logo}
        alt="App Logo"
        style={{
          width: "140px",
          marginBottom: "1.5rem",
          transition: "transform 0.3s ease",
          cursor: "pointer",
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      />

      <Box
        sx={{
          width: "100%",
          maxWidth: "500px",
          backgroundColor: "white",
          padding: 4,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h5" gutterBottom textAlign="center">
          Forgot Password
        </Typography>
        <Typography variant="body2" gutterBottom textAlign="center">
          Enter your email to reset your password
        </Typography>

        {message && <Alert severity="info">{message}</Alert>}

        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ marginTop: 2 }}
          onClick={handleResetPassword}
        >
          Send Reset Link
        </Button>

        <Link href="#" sx={{ marginTop: 2, display: "block", textAlign: "center" }} onClick={handleBackToLogin}>
          Back to Login
        </Link>
      </Box>
    </Box>
  );
};

export default ForgotPassword;
