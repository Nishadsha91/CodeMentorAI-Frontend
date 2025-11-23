// import React, { useEffect } from "react";
// import Sidebar from "../components/Sidebar";
// import Header from "../components/Header";
// import {CircleCheckBig, ShieldCheck } from "lucide-react";
// import { Navigate } from "react-router-dom";


// const Dashboard = () => {

//   return (
//     <div className="flex h-screen w-full bg-slate-900 text-slate-100">
//       <Sidebar />
//       <div className="flex flex-1 flex-col">
//         <Header />

//         <main className="flex-1 overflow-y-auto p-6">
//           <div className="max-w-7xl mx-auto space-y-10">

//             {/* ================== TOP CARDS ================== */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

//               {/* Problems Solved */}
//               <div className="bg-slate-800 rounded-xl p-6 shadow">
//                 <div className="flex items-center justify-between">
//                   <p className="text-slate-400 text-sm">Problems Solved</p>
//                     <CircleCheckBig />
//                 </div>
//                 <div className="mt-2">
//                   <span className="text-3xl font-bold">128</span>
//                   <span className="ml-2 text-sm text-emerald-400 font-medium">+12 this week</span>
//                 </div>
//               </div>

//               {/* XP Level */}
//               <div className="bg-slate-800 rounded-xl p-6 shadow">
//                 <div className="flex items-center justify-between">
//                   <p className="text-slate-400 text-sm">XP Level</p>
//                   <span className="text-indigo-400 font-semibold">Level 7</span>
//                 </div>
//                 <div className="mt-3 space-y-2">
//                   <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
//                     <div className="h-2 bg-indigo-500 rounded-full" style={{ width: "65%" }}></div>
//                   </div>
//                   <p className="text-xs text-slate-500">3500 / 5000 XP to next level</p>
//                 </div>
//               </div>

//               {/* Skill Badge */}
//               <div className="bg-slate-800 rounded-xl p-6 shadow">
//                 <div className="flex items-center justify-between">
//                   <p className="text-slate-400 text-sm">Skill Badge</p>
//                   <ShieldCheck />
//                 </div>
//                 <h3 className="mt-3 text-3xl font-bold">Intermediate</h3>
//               </div>

//             </div>

//             {/* ================== Progress Analytics ================== */}
//             <div>
//               <h2 className="text-xl font-semibold mb-4">Progress Analytics</h2>

//               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//                 {/* Skill Growth Chart */}
//                 <div className="bg-slate-800 p-6 rounded-xl shadow lg:col-span-2">
//                   <p className="text-sm text-slate-300 mb-4">Skill Growth Over Time</p>

//                   <div className="flex h-64 gap-4 items-end">
//                     {[
//                       { h: "30%", m: "Jan" },
//                       { h: "45%", m: "Feb" },
//                       { h: "40%", m: "Mar" },
//                       { h: "60%", m: "Apr" },
//                       { h: "55%", m: "May" },
//                       { h: "75%", m: "Jun" },
//                       { h: "65%", m: "Jul" },
//                     ].map((item, index) => (
//                       <div key={index} className="flex flex-col items-center justify-end w-full">
//                         <div className="w-full bg-indigo-600 rounded-md" style={{ height: item.h }}></div>
//                         <p className="text-xs text-slate-500 mt-2">{item.m}</p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Weak Area */}
//                 <div className="bg-slate-800 p-6 rounded-xl shadow">
//                   <p className="text-sm mb-4">Weak Area Detection</p>

//                   {[
//                     { label: "Dynamic Programming", percent: 60, color: "bg-amber-400" },
//                     { label: "Graphs", percent: 40, color: "bg-rose-500" },
//                     { label: "Arrays", percent: 90, color: "bg-emerald-500" },
//                   ].map((item) => (
//                     <div key={item.label} className="mb-4">
//                       <div className="flex justify-between text-sm mb-1">
//                         <span>{item.label}</span>
//                         <span>{item.percent}%</span>
//                       </div>
//                       <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
//                         <div
//                           className={`h-2 rounded-full ${item.color}`}
//                           style={{ width: `${item.percent}%` }}
//                         ></div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//               </div>
//             </div>

//             {/* ================== Recent Problems ================== */}
//             <div>
//               <h2 className="text-xl font-semibold mb-4">Recent Problems</h2>

//               <div className="rounded-xl overflow-hidden bg-slate-800 border border-slate-700">
//                 <table className="w-full text-left">
//                   <thead className="bg-slate-800">
//                     <tr className="border-b border-slate-700">
//                       <th className="px-6 py-3 text-slate-400 text-xs uppercase">Problem Name</th>
//                       <th className="px-6 py-3 text-slate-400 text-xs uppercase">Difficulty</th>
//                       <th className="px-6 py-3 text-slate-400 text-xs uppercase">Time Taken</th>
//                       <th className="px-6 py-3 text-slate-400 text-xs uppercase">Status</th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {[
//                       {
//                         name: "Two Sum",
//                         diff: "Easy",
//                         diffColor: "text-emerald-400 bg-emerald-500/20",
//                         time: "08:12",
//                         status: "Accepted",
//                         statusColor: "text-emerald-400",
//                       },
//                       {
//                         name: "Longest Substring",
//                         diff: "Medium",
//                         diffColor: "text-amber-400 bg-amber-500/20",
//                         time: "22:45",
//                         status: "Attempted",
//                         statusColor: "text-amber-400",
//                       },
//                       {
//                         name: "Median of Two Arrays",
//                         diff: "Hard",
//                         diffColor: "text-rose-400 bg-rose-500/20",
//                         time: "--",
//                         status: "Not Started",
//                         statusColor: "text-slate-500",
//                       },
//                     ].map((p) => (
//                       <tr key={p.name} className="border-b border-slate-700">
//                         <td className="px-6 py-4">{p.name}</td>
//                         <td className="px-6 py-4">
//                           <span className={`px-3 py-1 rounded-full text-xs ${p.diffColor}`}>
//                             {p.diff}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 text-slate-400">{p.time}</td>
//                         <td className={`px-6 py-4 ${p.statusColor}`}>{p.status}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { CircleCheckBig, ShieldCheck } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="flex h-screen w-full bg-[#1A1A1C] text-[#FFFFFF]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-10">

            {/* ================== TOP CARDS ================== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* Problems Solved */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <p className="text-[#A1A1A1] text-sm">Problems Solved</p>
                  <CircleCheckBig className="text-[#FFA116]" />
                </div>

                <div className="mt-3">
                  <span className="text-3xl font-bold text-white">128</span>
                  <span className="ml-2 text-sm text-emerald-400 font-medium">
                    +12 this week
                  </span>
                </div>
              </div>

              {/* XP Level */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <p className="text-[#A1A1A1] text-sm">XP Level</p>
                  <span className="text-[#FFA116] font-semibold">Level 7</span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="w-full h-2 bg-[#3A3A3C] rounded-full overflow-hidden">
                    <div
                      className="h-2 bg-[#FFA116] rounded-full"
                      style={{ width: "65%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-[#A1A1A1]">
                    3500 / 5000 XP to next level
                  </p>
                </div>
              </div>

              {/* Skill Badge */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <p className="text-[#A1A1A1] text-sm">Skill Badge</p>
                  <ShieldCheck className="text-[#FFA116]" />
                </div>

                <h3 className="mt-4 text-3xl font-bold text-white">
                  Intermediate
                </h3>
              </div>

            </div>

            {/* ================== Progress Analytics ================== */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-white">Progress Analytics</h2>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Skill Growth Chart */}
                <div className="bg-[#2A2A2D] border border-[#3A3A3C] p-6 rounded-xl lg:col-span-2">
                  <p className="text-sm text-[#A1A1A1] mb-4">Skill Growth Over Time</p>

                  <div className="flex h-64 gap-4 items-end">
                    {[
                      { h: "30%", m: "Jan" },
                      { h: "45%", m: "Feb" },
                      { h: "40%", m: "Mar" },
                      { h: "60%", m: "Apr" },
                      { h: "55%", m: "May" },
                      { h: "75%", m: "Jun" },
                      { h: "65%", m: "Jul" },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center justify-end w-full"
                      >
                        <div
                          className={`w-full rounded-md ${
                            index === 5
                              ? "bg-[#FFA116]"
                              : "bg-[#FFA116]/40"
                          }`}
                          style={{ height: item.h }}
                        ></div>

                        <p className="text-xs text-[#A1A1A1] mt-2">{item.m}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Weak Areas */}
                <div className="bg-[#2A2A2D] border border-[#3A3A3C] p-6 rounded-xl">
                  <p className="text-sm text-[#A1A1A1] mb-4">Weak Area Detection</p>

                  {[
                    { label: "Dynamic Programming", percent: 60, color: "bg-yellow-400" },
                    { label: "Graphs", percent: 40, color: "bg-rose-500" },
                    { label: "Arrays", percent: 90, color: "bg-emerald-500" },
                  ].map((item) => (
                    <div key={item.label} className="mb-5">
                      <div className="flex justify-between text-sm mb-1 text-white">
                        <span>{item.label}</span>
                        <span>{item.percent}%</span>
                      </div>

                      <div className="w-full h-2 bg-[#3A3A3C] rounded-full overflow-hidden">
                        <div
                          className={`h-2 rounded-full ${item.color}`}
                          style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* ================== Recent Problems ================== */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-white">Recent Problems</h2>

              <div className="rounded-xl overflow-hidden bg-[#2A2A2D] border border-[#3A3A3C]">
                <table className="w-full text-left">
                  <thead className="bg-[#2A2A2D]">
                    <tr className="border-b border-[#3A3A3C]">
                      <th className="px-6 py-3 text-[#A1A1A1] text-xs uppercase">Problem Name</th>
                      <th className="px-6 py-3 text-[#A1A1A1] text-xs uppercase">Difficulty</th>
                      <th className="px-6 py-3 text-[#A1A1A1] text-xs uppercase">Time Taken</th>
                      <th className="px-6 py-3 text-[#A1A1A1] text-xs uppercase">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {[
                      {
                        name: "Two Sum",
                        diff: "Easy",
                        diffColor: "text-emerald-300 bg-emerald-500/20",
                        time: "08:12",
                        status: "Accepted",
                        statusColor: "text-emerald-400",
                      },
                      {
                        name: "Longest Substring",
                        diff: "Medium",
                        diffColor: "text-yellow-300 bg-yellow-600/20",
                        time: "22:45",
                        status: "Attempted",
                        statusColor: "text-yellow-300",
                      },
                      {
                        name: "Median of Two Arrays",
                        diff: "Hard",
                        diffColor: "text-rose-300 bg-rose-600/20",
                        time: "--",
                        status: "Not Started",
                        statusColor: "text-gray-500",
                      },
                    ].map((p) => (
                      <tr key={p.name} className="border-b border-[#3A3A3C]">
                        <td className="px-6 py-4 text-white">{p.name}</td>

                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs ${p.diffColor}`}
                          >
                            {p.diff}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-[#A1A1A1]">{p.time}</td>

                        <td className={`px-6 py-4 ${p.statusColor}`}>
                          {p.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
