import React from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";


import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import GithubCallback from "./pages/GithubCallback";
import PublicDashboardPage from "./pages/PublicDashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";
import ResetPassword from "./pages/ResetPassword";
import ForgetPassword from "./pages/ForgetPassword";
import GoogleCallback from "./pages/GoogleCallback";


function App() {
  return (
    <>
      <Routes>

        <Route path="/" element={<PublicDashboardPage />}/>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard"element={  <ProtectedRoute> <DashboardPage />  </ProtectedRoute>}/>
        <Route path="/profile"element={  <ProtectedRoute> <ProfilePage />  </ProtectedRoute>}/>
        <Route path="/forgot-password" element={<ForgetPassword />} />
        <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />

        <Route path="/google/callback" element={<GoogleCallback />} />

        <Route path="/github/callback" element={<GithubCallback />} />

      </Routes>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#2A2A2D",
            color: "#fff",
            border: "1px solid #3A3A3C",
          },
        }}
      />
    </>
  );
}

export default App;
