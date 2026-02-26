import React, { useContext } from "react";
import { UserContext } from "./userContext/Userprovider";
import { Navigate, Outlet } from "react-router-dom";

const Protectedroute = () => {
  const { user } = useContext(UserContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default Protectedroute;
