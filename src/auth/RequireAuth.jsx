import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function RequireAuth({ children }) {
  const { session, loading } = useAuth();
  const loc = useLocation();
  if (loading) return <div className="grid min-h-screen place-items-center text-primary">…</div>;
  if (!session) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}
