
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import App from "./App";

import "./index.css";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Notes from "./pages/Notes";
import AdminPortal from "./pages/AdminPortal/AdminPortal";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<Navigate to="/donation" replace />} />
          <Route path="/donation" element={<Dashboard />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/admin-portal" element={<AdminPortal />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);