import type { FC } from "react";

import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks/reduxHooks";

interface Props {
  children: React.ReactNode;
  mode: "user" | "guest";
}

export const ProtectedRoute: FC<Props> = ({ children, mode }) => {
  const isAuthenticated = useAppSelector(
    (state) => state.users.isAuthenticated,
  );
  if (mode === "guest") {
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return children;
  }
  if (mode === "user") {
    if (isAuthenticated) return <Navigate to="/" replace />;
    else return children;
  }
};
