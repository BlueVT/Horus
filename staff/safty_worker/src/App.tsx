import * as React from "react";
import { ThemeProvider, createTheme, styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { Outlet, useLocation } from "react-router-dom";

import TopBar from "./components/TopBar";
import SideBar from "./components/SideBar";
import { getDesignTokens } from "./theme";

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const App: React.FC = () => {
  const location = useLocation();
  const isAuthRoute = ["/login", "/signup", "/forget"].includes(location.pathname);

  const [open, setOpen] = React.useState<boolean>(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const [mode, setMode] = React.useState<"light" | "dark">(
    (localStorage.getItem("currentMode") as "light" | "dark") || "light"
  );

  const theme = React.useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        {!isAuthRoute && (
          <>
            <TopBar open={open} handleDrawerOpen={handleDrawerOpen} setMode={setMode} />
            <SideBar open={open} handleDrawerClose={handleDrawerClose} />
          </>
        )}
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          {!isAuthRoute && <DrawerHeader />}
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;