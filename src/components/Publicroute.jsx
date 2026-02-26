import React, { useContext } from "react";
import { UserContext } from "./userContext/Userprovider";
import { Navigate, Outlet } from "react-router-dom";

const Publicroute = () => {
  const { user } = useContext(UserContext);

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

export default Publicroute;
