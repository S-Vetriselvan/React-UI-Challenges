import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import StatusPage from "../pages/StatusPage";
import CreateNewPassword from "../pages/CreateNewPassword";
import Verification from "../pages/Verification";
import Home from "../pages/Home";

const AppRoutes = () => {
  const location = useLocation() ;
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== "/login") {
      navigate("/login", { replace: true });
    }
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/reset-password" element={<ResetPassword />} />

      <Route path="/verification/:method" element={<Verification />} />

      <Route path="/status/:type/:context" element={<StatusPage />} />

      <Route path="/create-new-password" element={<CreateNewPassword />} />

      <Route path="*" element={<Navigate to="/login" />} />
      <Route path="/home/:user" element={<Home/>} />
    </Routes>
  );
};

export default AppRoutes;