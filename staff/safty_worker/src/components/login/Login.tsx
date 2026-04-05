import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Link, Alert, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Image1 from './pngegg.png';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === 'johndoe@gmail.com' && password === 'pass123') {
      console.log('Login successful');
      // Authentication state update logic can be added here if needed
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  const handleForgotPassword = () => {
    navigate('/forget');
  };

  const handleCreateAccount = () => {
    navigate('/signup');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
          padding: 6,
          borderRadius: 2,
          boxShadow: 3,
          width: '900px', // Set a fixed width
          maxWidth: '90%', // Ensure responsiveness
        }}
      >
        <img src={Image1} alt="Logo" style={{ marginBottom: 16, width: 100, height: 100 }} />
        <Typography variant="h5" gutterBottom>
          Sign In
        </Typography>
        <Typography variant="body2" gutterBottom>
          Enter your email and password
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type={showPassword ? 'text' : 'password'}
          variant="outlined"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={togglePasswordVisibility} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ marginTop: 2 }}
          onClick={handleLogin}
        >
          Continue
        </Button>
        <Typography variant="body2" sx={{ marginTop: 2 }}>
          By clicking continue, you agree to our{' '}
          <Link href="#">Terms of Service</Link> and{' '}
          <Link href="#">Privacy Policy</Link>
        </Typography>
        <Link href="#" sx={{ marginTop: 2 }} onClick={handleForgotPassword}>
          Forgot password?
        </Link>
        <Typography variant="body2" sx={{ marginTop: 2 }}>
          Don't have an account?{' '}
          <Link href="#" onClick={handleCreateAccount}>
            Create account
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;