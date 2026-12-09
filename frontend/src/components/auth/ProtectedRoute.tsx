import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main>
        <p>Yükleniyor...</p>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/giris" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
