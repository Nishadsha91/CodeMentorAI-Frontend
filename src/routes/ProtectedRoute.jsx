// import { Navigate, useLocation } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function ProtectedRoute({ children }) {
//   const { loading, user } = useContext(AuthContext);
//   const token = localStorage.getItem("access_token");
//   const location = useLocation();

//   // 👇 Wait for AuthContext to finish loading (Fixes white blank page)
//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen text-white text-xl">
//         Loading...
//       </div>
//     );
//   }

//   // Routes that require login
//   const protectedRoutes = ["/dashboard", "/profile"];

//   if (protectedRoutes.includes(location.pathname) && !token) {
//     return <Navigate to="/login" replace />;
//   }

//   // Auth pages (login/register) should not be visible if logged in
//   const authPages = ["/login", "/register"];
//   if (token && authPages.includes(location.pathname)) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   return children;
// }


import { Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  // 1) Fix white blank screen by waiting for AuthContext
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl bg-[#1A1A1C]">
        Loading...
      </div>
    );
  }

  // 2) After loading, if no user → redirect
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
