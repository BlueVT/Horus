import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { useMemo, useState } from "react";
import { getDesignTokens } from "./components/theme";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

import Layout from "./components/Layout";
import IncidentFeed from "./components/IncidentFeed";
import CreateReport from "./components/CreateReport";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Profile from "./components/Profile";
import Settings from "./components/Settings";
import IncidentMap from "./components/IncidentMap";
import IncidentTracking from "./components/IncidentTracking";
import IncidentDetails from "./components/IncidentDetails";
import FAQ from "./components/FAQ";
import ForgotPassword from "./components/ForgotPassword";


function App() {
  const [mode, setMode] = useState<"light" | "dark">(
    (localStorage.getItem("currentMode") as "light" | "dark") || "light"
  );

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);


  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route
            element={<Layout mode={mode} setMode={setMode} />}
          >
            <Route path="/feed" element={<IncidentFeed />} />
            <Route path="/create" element={<CreateReport />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/map" element={<IncidentMap />} />
            <Route path="/tracking" element={<IncidentTracking />} />
            <Route path="/incident/:incidentId" element={<IncidentDetails />} />
            <Route path="/faq" element={<FAQ />}/>
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
