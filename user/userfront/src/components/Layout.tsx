import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface LayoutProps {
    mode: "light" | "dark";
    setMode: React.Dispatch<React.SetStateAction<"light" | "dark">>;
  }

const Layout: React.FC<LayoutProps> = ({ setMode }) => {
  const [open, setOpen] = useState(true);

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  const location = useLocation();
  const hideLayout = location.pathname === "/login" || location.pathname === "/signup";

  if (hideLayout) return <Outlet />;

  return (
    <div style={{ display: "flex" }}>
      <Topbar open={open} handleDrawerOpen={handleDrawerOpen} setMode={setMode} />
      <Sidebar open={open} handleDrawerClose={handleDrawerClose} />
      <main
        style={{
          flexGrow: 1,
          padding: "1.5rem",
          marginTop: "64px", 
        }}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
