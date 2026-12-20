import { Navigate, useLocation } from "react-router-dom";

export function LegacyHomeTheatreRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: "/home-theatre", search, hash }} replace />;
}