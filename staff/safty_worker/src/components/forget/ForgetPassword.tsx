import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Link, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Image1 from './pngegg.png';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleResetPassword = () => {
    // Simulate password reset logic
    if (email) {
      setMessage('Password reset link has been sent to your email.');
    } else {
      setMessage('Please enter a valid email address.');
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#d3d3d3',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          backgroundColor: 'white',
          padding: 4,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <img src={Image1} alt="Logo" style={{ marginBottom: 16, width: 100, height: 100 }} />
        <Typography variant="h5" gutterBottom>
          Forgot Password
        </Typography>
        <Typography variant="body2" gutterBottom>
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
        <Link href="#" sx={{ marginTop: 2 }} onClick={handleBackToLogin}>
          Back to Login
        </Link>
      </Box>
    </Box>
  );
};

export default ForgotPassword;