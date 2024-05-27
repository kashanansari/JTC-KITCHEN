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

const ProtectedRoute = ({ allowedRoles, redirectTo }) => {
  const user = useSelector((state) => state.user.user);
  console.log("user", user);

  if (!user) {
    return <Navigate to="/login" />;
  }
  if (!allowedRoles.includes(user?.user?.type)) {
    return <Navigate to={redirectTo} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
