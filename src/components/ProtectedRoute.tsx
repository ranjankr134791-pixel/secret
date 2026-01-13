import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../lib/session";

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  return isLoggedIn() ? children : <Navigate to="/" replace />;
}
