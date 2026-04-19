import React, { useState } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";

// hooks
import { useAutoLogout } from "./hooks/useAutoLogout";

// layouts
import Sidebar from "./Components/bars/SideBar";
import NavBar from "./Components/bars/NavBar";

// pages
import Dashboard from "./Pages/Dashboard";
import AppointmentManagement from "./Pages/AppointmentManagement";
import Patients from "./Pages/Patients";
import Services from "./Pages/Services";
import PaymentsAndReports from "./Pages/PaymentsAndReports";
import AdminSettings from "./Pages/AdminSettings";
import Slots from "./Pages/Slots";
import Therapists from "./Pages/Therapists";

// auth pages
import Login from "./Pages/Auth/Login";
import ForgotPassword from "./Pages/Auth/ForgotPassword";

/* ---------------- AUTH CHECK ---------------- */

const isAuthenticated = () => {
  return Boolean(localStorage.getItem("Admintoken"));
};

/* ---------------- PROTECTED LAYOUT ---------------- */

function ProtectedLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Auto logout after 1 hour of inactivity
  useAutoLogout(60 * 60 * 1000); // 1 hour in milliseconds

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <div className="lg:ml-60">
        <NavBar
          onToggleSidebar={() =>
            setIsSidebarOpen((s) => !s)
          }
        />

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/* ---------------- PUBLIC ROUTE ---------------- */

function PublicRoute({ children }) {
  if (isAuthenticated()) {
    return <Navigate to="/" replace />;
  }
  return children;
}

/* ---------------- ROUTER ---------------- */

const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: "/forgot-password",
    element: (
      <PublicRoute>
        <ForgotPassword />
      </PublicRoute>
    ),
  },

  /* ---------- PROTECTED APP ---------- */
  {
    path: "/",
    element: <ProtectedLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "appointmentmanagement", element: <AppointmentManagement /> },
      { path: "patients", element: <Patients /> },
      { path: "services", element: <Services /> },
      { path: "reports", element: <PaymentsAndReports /> },
      { path: "admin-settings", element: <AdminSettings /> },
      { path: "slots", element: <Slots /> },
      { path: "therapists", element: <Therapists /> },

      /* fallback */
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

/* ---------------- APP ---------------- */

export default function App() {
  return <RouterProvider router={router} />;
}
