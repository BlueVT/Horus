import React from "react";
import { Paper, Stack, Typography, useTheme } from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import { data1, data3, data4 } from "./data";
import Card from "./card";

// Define CardProps type for passing props to Card component
// Removed unused CardProps interface

// Row1 component
const Row1: React.FC = () => {
  const theme = useTheme();

  return (
    <Stack
      direction="row"
      flexWrap="wrap"
      gap={2}
      justifyContent={{ xs: "center", sm: "space-between" }}
    >
      <Card
        icon={
          <EmailIcon
            sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
          />
        }
        title="12,361"
        subTitle="Emails Sent"
        increase="+14%"
        data={data1}
        scheme="nivo"
      />
      <Card
        icon={
          <PersonAddIcon
            sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
          />
        }
        title="32,441"
        subTitle="New Tasks"
        increase="+5%"
        data={data3}
        scheme="accent"
      />
      <Card
        icon={
          <TrafficIcon
            sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
          />
        }
        title="1,325,134"
        subTitle="Traffic Received"
        increase="+43%"
        data={data4}
        scheme="dark2"
      />
    </Stack>
  );
};

// Map component
const Map: React.FC = () => {
  return (
    <Paper sx={{ padding: 2, marginTop: 3 }}>
      <Typography variant="h6" mb={2}>
        Incident Map
      </Typography>
      <iframe
        className="w-100"
        height="300"
        width="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.4611577968996!2d-80.42586552401682!3d37.22838487215514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x884d950cb682b7f7%3A0xf37f02b2a3bb2bb6!2sVirginia%20Tech!5e0!3m2!1sen!2sus!4v1712167894567!5m2!1sen!2sus"
      ></iframe>
    </Paper>
  );
};

// Dashboard component
const Dashboard: React.FC = () => {
  return (
    <Stack spacing={3}>
      <Row1 />
      <Map />
    </Stack>
  );
};

export default Dashboard;
