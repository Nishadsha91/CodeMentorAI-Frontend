// import React, { useState, useRef, useEffect, useContext } from "react";
// import {
//   Menu,
//   Search,
//   Bell,
//   ChevronDown,
//   User,
//   LogOut,
//   Settings,
//   ArrowLeft,
// } from "lucide-react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// const Header = () => {
//   const [open, setOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   const navigate = useNavigate();
//   const location = useLocation();

//   const { user } = useContext(AuthContext); 

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Logout
//   const handleLogout = () => {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("refresh_token");
//     navigate("/login", { replace: true });
//   };

//   // Back Button Logic
//   const goBack = () => {
//     if (location.pathname !== "/dashboard") {
//       navigate(-1);
//     }
//   };

//   return (
//     <header
//       className="sticky top-0 z-20 h-16 flex items-center justify-between 
//       px-4 sm:px-6 md:px-8 
//       bg-slate-900/80 backdrop-blur-sm 
//       border-b border-slate-800"
//     >
//       {/* LEFT SECTION */}
//       <div className="flex items-center gap-3">

//         {/* ⭐ Back Button (Hidden on Dashboard) */}
//         {location.pathname !== "/dashboard" && (
//           <button
//             onClick={goBack}
//             className="bg-slate-800 h-9 w-9 flex items-center justify-center
//             rounded-md text-slate-300 hover:bg-slate-700 hover:text-white"
//           >
//             <ArrowLeft size={20} />
//           </button>
//         )}

//         {/* Mobile Menu Button */}
//         <button
//           className="lg:hidden bg-slate-800 h-9 w-9 flex items-center justify-center 
//           rounded-md text-slate-300 hover:bg-slate-700 hover:text-white"
//         >
//           <Menu size={20} />
//         </button>

//         {/* Search Bar (Hidden on mobile) */}
//         <div className="relative hidden sm:block">
//           <Search
//             size={18}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
//           />
//           <input
//             type="search"
//             placeholder="Search problems..."
//             className="w-60 md:w-72 bg-slate-800 rounded-md py-2 pl-10 pr-4 
//             text-sm text-slate-200 placeholder-slate-500 
//             focus:ring-2 focus:ring-indigo-500 outline-none"
//           />
//         </div>
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="flex items-center gap-4">

//         {/* Notification */}
//         <button
//           className="bg-slate-800 h-9 w-9 flex items-center justify-center 
//           rounded-full text-slate-300 hover:bg-slate-700 hover:text-white"
//         >
//           <Bell size={18} />
//         </button>

//         {/* Profile Dropdown */}
//         <div className="relative" ref={dropdownRef}>
//           <button
//             onClick={() => setOpen(!open)}
//             className="flex items-center gap-2"
//           >
//             {/* Avatar */}
// <div
//   className="w-9 h-9 rounded-full bg-cover bg-center"
//   style={{
//     backgroundImage: `url(${
//       user?.profile_image
//         ? `http://127.0.0.1:8000${user.profile_image}`
//         : "https://api.dicebear.com/7.x/initials/svg?seed=" + user?.full_name
//     })`,
//   }}
// />


//             {/* Username */}
//             <div className="hidden md:flex flex-col items-start">
//               <span className="text-sm font-semibold text-slate-100">
//                 {user?.full_name || "User"}
//               </span>
//               <span className="text-xs text-slate-400">
//                 {user?.role || "Member"}
//               </span>
//             </div>

//             <ChevronDown size={18} className="hidden md:block text-slate-400" />
//           </button>

//           {/* Dropdown Menu */}
//           {open && (
//             <div
//               className="absolute right-0 mt-2 w-48 rounded-lg bg-slate-800 
//               shadow-xl border border-slate-700"
//             >
//               <Link
//                 to="/profile"
//                 className="flex items-center gap-3 w-full px-4 py-2 
//                 text-sm text-slate-200 hover:bg-slate-700"
//               >
//                 <User size={16} /> Profile
//               </Link>

//               <button
//                 className="flex items-center gap-3 w-full px-4 py-2 
//                 text-sm text-slate-200 hover:bg-slate-700"
//               >
//                 <Settings size={16} /> Settings
//               </button>

//               <div className="border-t border-slate-700"></div>

//               <button
//                 onClick={handleLogout}
//                 className="flex items-center gap-3 w-full px-4 py-2 
//                 text-sm text-red-400 hover:bg-slate-700"
//               >
//                 <LogOut size={16} /> Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import React, { useState, useRef, useEffect, useContext } from "react";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Settings,
  ArrowLeft,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useContext(AuthContext);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login", { replace: true });
  };

  // Back Logic
  const goBack = () => {
    if (location.pathname !== "/dashboard") navigate(-1);
  };

  return (
    <header
      className="
      sticky top-0 z-20 h-16 w-full
      bg-[#1A1A1C]/80 backdrop-blur-md
      border-b border-[#3A3A3C]
      flex items-center justify-between
      px-4 sm:px-6 md:px-8
    "
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-3">

        {/* Back Button */}
        {location.pathname !== "/dashboard" && (
          <button
            onClick={goBack}
            className="
              h-9 w-9 rounded-md bg-[#2A2A2D]
              flex items-center justify-center
              text-[#A1A1A1] hover:text-white
              hover:bg-[#333336]
              transition
            "
          >
            <ArrowLeft size={18} />
          </button>
        )}

        {/* Mobile Menu */}
        <button
          className="
            lg:hidden h-9 w-9 rounded-md bg-[#2A2A2D]
            flex items-center justify-center text-[#A1A1A1]
            hover:text-white hover:bg-[#333336] transition
          "
        >
          <Menu size={20} />
        </button>

        {/* Search Bar */}
        <div className="relative hidden sm:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A7A7A]"
          />

          <input
            type="search"
            placeholder="Search problems..."
            className="
              w-60 md:w-72 h-10
              bg-[#2A2A2D] text-white
              rounded-md pl-10 pr-3 text-sm
              placeholder-[#777]
              border border-[#3A3A3C]
              hover:border-[#4A4A4C]
              focus:ring-1 focus:ring-[#FFA116]
              outline-none
              transition
            "
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {/* Notification Button */}
        <button
          className="
            h-9 w-9 rounded-full bg-[#2A2A2D]
            flex items-center justify-center text-[#A1A1A1]
            hover:text-white hover:bg-[#333336] transition
          "
        >
          <Bell size={18} />
        </button>

        {/* PROFILE DROPDOWN */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2"
          >
            {/* Avatar */}
            <div
              className="
                w-9 h-9 rounded-full bg-cover bg-center
                border border-[#3A3A3C]
              "
style={{
  backgroundImage: user
    ? `url(${
        user.profile_image
          ? `http://127.0.0.1:8000${user.profile_image}`
          : "https://api.dicebear.com/7.x/initials/svg?seed=" +
            (user.full_name || user.username)
      })`
    : "none",
}}

            />

            {/* Username */}
            <div className="hidden md:flex flex-col leading-tight">
              <span className="text-sm text-white font-medium">
                {user?.full_name || "User"}
              </span>
              <span className="text-xs text-[#A1A1A1]">
                {user?.role || "Member"}
              </span>
            </div>

            <ChevronDown size={18} className="hidden md:block text-[#A1A1A1]" />
          </button>

          {/* Dropdown */}
          {open && (
            <div
              className="
                absolute right-0 mt-3 w-48
                bg-[#1E1E1E] border border-[#3A3A3C]
                rounded-lg shadow-xl
                overflow-hidden
                animate-fadeIn
              "
            >
              <Link
                to="/profile"
                className="
                  flex items-center gap-3 px-4 py-2
                  text-sm text-white hover:bg-[#2A2A2D]
                "
              >
                <User size={16} /> Profile
              </Link>

              <button
                className="
                  flex items-center gap-3 px-4 py-2
                  text-sm text-white hover:bg-[#2A2A2D]
                  w-full text-left
                "
              >
                <Settings size={16} /> Settings
              </button>

              <div className="border-t border-[#3A3A3C]"></div>

              <button
                onClick={handleLogout}
                className="
                  flex items-center gap-3 px-4 py-2
                  text-sm text-red-400 hover:bg-[#2A2A2D]
                  w-full text-left
                "
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
