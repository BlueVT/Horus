import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import App from "./App";
import Dashboard from "./page/dashboard/Dashboard";
import History from "./page/history/History";
import AssignedTask from "./page/assignedtask/AssignedTask";
import FAQ from "./page/faq/FAQ";
import Form from "./page/form/Form";
import NotFound from "./page/notfound/NotFound";
import BarChart from "./page/barchart/BarChart";
import PieChart from "./page/piechart/PieChart";
import LineChart from "./page/linechart/LineChart";
import Map from "./page/map/Map";
import Login from "./components/login/Login";
import Signup from "./components/signup/Signup";
import ForgotPassword from "./components/forget/ForgetPassword";
// Import the new component

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Navigate to="/login" />} />
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />
      <Route path="forget" element={<ForgotPassword />} /> 
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="history" element={<History />} />
      <Route path="assignedtask" element={<AssignedTask />} />
      <Route path="faq" element={<FAQ />} />
      <Route path="form" element={<Form />} />
      <Route path="notfound" element={<NotFound />} />
      <Route path="bar" element={<BarChart />} />
      <Route path="pie" element={<PieChart />} />
      <Route path="line" element={<LineChart />} />
      <Route path="map" element={<Map />} />
    </Route>
  )
);

const rootElement = document.getElementById("root");

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
} else {
  throw new Error("Root element not found");
}