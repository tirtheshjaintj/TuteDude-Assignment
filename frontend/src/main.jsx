import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import { AuthGuard } from "./AuthGuard";
import HomeScreen from "./Screens/HomeScreen/HomeScreen";
import AdminLogin from "./Screens/AdminAuth/AdminLogin";
import AdminSignup from "./Screens/AdminAuth/AdminSignup";
import AdminDashboard from "./Screens/Admin/Dashboard.jsx";
import CandidateLogin from "./Screens/Candidate/CandidateLogin.jsx";
import CandidateInterview from "./Screens/Candidate/CandidateInterview.jsx";
import PostInterview from "./Screens/Candidate/PostInterview.jsx";

// Create the router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomeScreen />,
      },
      {
        path: "/admin-login",
        element: <AdminLogin />,
      },
      {
        path: "/admin-signup",
        element: <AdminSignup />,
      },
      {
        path: "/admin",
        element: (
          <AuthGuard>
            <Layout />
          </AuthGuard>
        ),
        children: [
          {
            path: ":adminId", // ✅ relative to /admin
            element: <AdminDashboard />,
          },
        ],
      },
      {
        path: "/candidate",
        element: <Layout />,
        children: [
          {
            index: true, // ✅ default route for /candidate
            element: <CandidateLogin />,
          },
          {
            path: ":id", // ✅ relative to /candidate
            element: <CandidateInterview />,
          },
          {
            path: "end-interview", // ✅ relative to /candidate
            element: <PostInterview />,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
