import React, { lazy } from "react";
import { Routes, Route,Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { Suspense } from "react";
const AuthApp = lazy(() => import("auth/AuthApp"));
const DashboardApp = lazy(()=>import("dashboard/Dashboard"))
const ProfileApp = lazy(()=>import("profile/Profile"))
const SettingsApp = lazy(()=>import("settings/Settings"))
function App() {
  return (
      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<Navigate to="/auth" replace />} />
          <Route path="/auth/*" element={<AuthApp />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardApp />} />

            <Route path="/profile" element={<ProfileApp />} />

            <Route path="/settings" element={<SettingsApp />} />
          </Route>
        </Routes>
      </Suspense>
  );
}

export default App;
