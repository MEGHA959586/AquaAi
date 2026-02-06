import React, { useState } from "react";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import { UserRole } from "./types";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user } = useAuth();
  const [selectedRole, setSelectedRole] = useState(UserRole.CONSUMER);

  if (!user) {
    return <Auth selectedRole={selectedRole} setSelectedRole={setSelectedRole} />;
  }

  return <Dashboard userRole={selectedRole} />;
}
