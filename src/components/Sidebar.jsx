// import React from "react";
// import {
//   LayoutDashboard,
//   Code2,
//   CalendarClock,
//   Users,
//   TrendingUp,
// } from "lucide-react";

// const Sidebar = () => {
//   const links = [
//     { icon: <LayoutDashboard size={20} />, label: "Dashboard", active: true },
//     { icon: <Code2 size={20} />, label: "Problems" },
//     { icon: <CalendarClock size={20} />, label: "Mock Interviews" },
//     { icon: <Users size={20} />, label: "Pair Programming" },
//     { icon: <TrendingUp size={20} />, label: "Career Path" },
//   ];

//   return (
//     <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800">
//       {/* Logo */}
//       <div className="flex h-16 items-center  px-6 border-b border-slate-800">
       
//             <img src="/CodeLogo.png" alt=""  className="w-11 h-10  object-contain drop-shadow-md rounded-lg"/>
      
//         <h2 className="text-lg font-bold text-slate-100">CodeMentor</h2>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 px-4 py-4 space-y-1">
//         {links.map((item, idx) => (
//           <a
//             key={idx}
//             className={`flex items-center gap-3 px-3 py-4 rounded-md text-sm transition
//               ${
//                 item.active
//                   ? "bg-indigo-500/10 text-indigo-400 font-semibold"
//                   : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
//               }
//             `}
//             href="#"
//           >
//             <span className="text-xl">{item.icon}</span>
//             {item.label}
            
//           </a>
//         ))}
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;


import React from "react";
import {
  LayoutDashboard,
  Code2,
  CalendarClock,
  Users,
  TrendingUp,
} from "lucide-react";

const Sidebar = () => {
  const links = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", active: true },
    { icon: <Code2 size={20} />, label: "Problems" },
    { icon: <CalendarClock size={20} />, label: "Mock Interviews" },
    { icon: <Users size={20} />, label: "Pair Programming" },
    { icon: <TrendingUp size={20} />, label: "Career Path" },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-[#1E1E1E] border-r border-[#3A3A3C]">
      
      {/* Logo */}
      <div className="flex items-center h-16 px-6 border-b border-[#3A3A3C]">
        <img
          src="/CodeLogo.png"
          alt="Logo"
          className="w-11 h-10 object-contain rounded-lg"
        />
        <h2 className="text-lg font-semibold text-white  tracking-wide">
          CodeMentor
        </h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        {links.map((item, idx) => (
          <button
            key={idx}
            className={`flex items-center gap-3 px-4 py-3 w-full rounded-md text-sm transition-all duration-200
              ${
                item.active
                  ? "bg-[#282829] text-[#FFA116] font-semibold"
                  : "text-[#A1A1A1] hover:bg-[#2A2A2D] hover:text-white"
              }
            `}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

    </aside>
  );
};

export default Sidebar;
