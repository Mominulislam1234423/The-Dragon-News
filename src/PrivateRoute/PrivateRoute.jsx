import { useContext } from "react";
import { useLocation } from "react-router";
import { Navigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import Leoding from "./Leoding";

export default function PrivateRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <Leoding></Leoding>;
  }

  if (user && user.email) {
    return children;
  }
  return <Navigate state={location.pathname} to={"/auth/login"}></Navigate>;
}
