import React, { useState, ChangeEvent } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
} from '@mui/material';

interface UserInfo {
  name: string;
  email: string;
  password: string;
  notifications: boolean;
}

const Form: React.FC = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: '',
    email: '',
    password: '',
    notifications: false,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserInfo((prevInfo) => ({
      ...prevInfo,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setUserInfo((prevInfo) => ({
      ...prevInfo,
      [name]: checked,
    }));
  };

  const handleSave = () => {
    // Replace with actual API call
    console.log('User settings saved:', userInfo);
  };

  return (
    <Box sx={{ padding: 3, maxWidth: 600, margin: 'auto' }}>
      <Typography variant="h4" align="center" sx={{ marginBottom: 3 }}>
        User Settings
      </Typography>

      <TextField
        label="Name"
        variant="outlined"
        fullWidth
        margin="normal"
        name="name"
        value={userInfo.name}
        onChange={handleChange}
      />

      <TextField
        label="Email"
        variant="outlined"
        fullWidth
        margin="normal"
        name="email"
        value={userInfo.email}
        onChange={handleChange}
      />

      <TextField
        label="Password"
        type="password"
        variant="outlined"
        fullWidth
        margin="normal"
        name="password"
        value={userInfo.password}
        onChange={handleChange}
      />

      <FormControlLabel
        control={
          <Checkbox
            checked={userInfo.notifications}
            onChange={handleCheckboxChange}
            name="notifications"
            color="primary"
          />
        }
        label="Receive Notifications"
      />

      <Box sx={{ textAlign: 'center', marginTop: 2 }}>
        <Button variant="contained" color="primary" onClick={handleSave}>
          Save Changes
        </Button>
      </Box>
    </Box>
  );
};

export default Form;
