// import React from "react";
// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import { useSelector } from "react-redux";

// const ProtectedRoute = () => {
//   const { pathname } = useLocation();
//   const { user } = useSelector((store) => store.user);

//   return user ? (
//     <Outlet />
//   ) : (
//     <Navigate to={`/login`} state={{ from: pathname }} />
//   );
// };

// export default ProtectedRoute;

// ProtectedRoute.js
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ station = false, coordinator = false }) => {
  const user = useSelector((state) => state?.user);
  console.log("user1234", user);
  console.log("stationstation", station);

  console.log("coordinatorcoordinator", coordinator);
  if (station) {
    return user?.user?.type == "Station" ? (
      <Outlet />
    ) : (
      <Navigate to={"/login"} />
    );
  } else if (coordinator) {
    return user?.user?.type == "Coordinator" ? (
      <Outlet />
    ) : (
      <Navigate to={"/login"} />
    );
  }
};

export default ProtectedRoute;
