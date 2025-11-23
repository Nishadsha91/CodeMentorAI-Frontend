// import React, { useState, useContext, useRef } from "react";
// import {
//   Bell,
//   Settings,
//   Edit3,
//   Upload,
//   Github,
//   Linkedin,
//   Award,
//   Flame,
//   Check,
//   Trash2,
// } from "lucide-react";

// import Header from "../components/Header";
// import { AuthContext } from "../context/AuthContext";
// import { updateProfile, getProfile } from "../api/auth";
// import EditProfileModal from "../components/EditProfileModal";

// const ProfilePage = () => {
//   const { user, setUser } = useContext(AuthContext);

//   const [showEditModal, setShowEditModal] = useState(false);

//   const [activeTab, setActiveTab] = useState("account");
//   const [email, setEmail] = useState(user?.email || "");

//   const fileInputRef = useRef(null);

//   // 🔵 When pencil icon clicked → open file picker
//   const handleAvatarClick = () => {
//     if (fileInputRef.current) {
//       fileInputRef.current.click();
//     }
//   };

//   // 🔵 When user selects image → upload immediately
//   const handleImageSelected = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("profile_image", file);

//     try {
//       await updateProfile(formData);

//       const updated = await getProfile();
//       setUser(updated); // refresh auth context

//       alert("Profile picture updated!");
//     } catch (err) {
//       console.log(err);
//       alert("Image upload failed!");
//     }
//   };

//   // Fake data
//   const streakData = [
//     { day: "Mon", completed: true },
//     { day: "Tue", completed: true },
//     { day: "Wed", completed: true },
//     { day: "Thu", completed: true },
//     { day: "Fri", completed: true },
//     { day: "Sat", completed: false },
//     { day: "Sun", completed: false },
//   ];

//   const activityData = [
//     { month: "Jan", value: 25 },
//     { month: "Feb", value: 40 },
//     { month: "Mar", value: 80 },
//     { month: "Apr", value: 60 },
//     { month: "May", value: 30 },
//     { month: "Jun", value: 50 },
//     { month: "Jul", value: 75 },
//     { month: "Aug", value: 65 },
//     { month: "Sep", value: 45 },
//     { month: "Oct", value: 55 },
//     { month: "Nov", value: 85 },
//     { month: "Dec", value: 35 },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
//       <Header />

//       <main className="px-4 sm:px-6 lg:px-10 py-5 lg:py-10">
//         <div className="max-w-7xl mx-auto">
//           <div className="mb-8">
//             <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2">
//               My Profile
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Manage your account settings and track your progress
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* LEFT COLUMN */}
//             <div className="lg:col-span-1 flex flex-col gap-8">
//               {/* Profile Card */}
//               <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
//                 <div className="flex flex-col items-center text-center gap-4">
//                   {/* Avatar */}
//                   <div className="relative">
//                     <div
//                       className="w-32 h-32 bg-cover bg-center rounded-full border-4 border-white dark:border-gray-800 shadow-lg"
//                       style={{
// backgroundImage: `url(${
//   user?.profile_image
//     ? user.profile_image.startsWith("http")
//       ? user.profile_image
//       : "http://127.0.0.1:8000" + user.profile_image
//     : "https://api.dicebear.com/7.x/initials/svg?seed=" + user?.full_name
// })`

//                       }}
//                     />

//                     {/* Pencil Icon */}
//                     <button
//                       onClick={handleAvatarClick}
//                       className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 transition-colors"
//                     >
//                       <Edit3 size={16} />
//                     </button>

//                     {/* Hidden file input */}
//                     <input
//                       type="file"
//                       ref={fileInputRef}
//                       className="hidden"
//                       accept="image/*"
//                       onChange={handleImageSelected}
//                     />
//                   </div>

//                   {/* User Info */}
//                   <div className="space-y-1">
//                     <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//                       {user?.full_name || "User"}
//                     </h2>

//                     <p className="text-gray-500 dark:text-gray-400">
//                       {user?.email}
//                     </p>

//                     <p className="text-gray-500 dark:text-gray-400 text-sm">
//                       Role: {user?.role || "Member"}
//                     </p>
//                   </div>

//                   {/* Edit Profile Button */}
//                   <button
//                     onClick={() => setShowEditModal(true)}
//                     className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg py-2.5 font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
//                   >
//                     Edit Profile
//                   </button>

//                   <div className="flex gap-4 pt-2">
//                     <a
//                       href={user?.github_url || "#"}
//                       className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
//                     >
//                       <Github size={18} />
//                     </a>
//                     <a
//                       href={user?.linkedin_url || "#"}
//                       className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
//                     >
//                       <Linkedin size={18} />
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               {/* XP Card */}
//               <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
//                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
//                   XP & Level
//                 </h3>

//                 <div className="flex flex-col items-center gap-4">
//                   <Award className="w-20 h-20 text-blue-600" />

//                   <div className="w-full space-y-3">
//                     <div className="flex justify-between text-sm">
//                       <span className="font-semibold text-gray-900 dark:text-white">
//                         Level: Adept
//                       </span>
//                       <span className="text-gray-900 dark:text-white">
//                         750/1000 XP
//                       </span>
//                     </div>

//                     <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
//                       <div
//                         className="bg-blue-600 h-2 rounded-full"
//                         style={{ width: "75%" }}
//                       />
//                     </div>

//                     <p className="text-gray-500 dark:text-gray-400 text-sm text-center">
//                       250 XP to next level
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Weekly Streak */}
//               <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
//                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
//                   Weekly Streak
//                 </h3>

//                 <div className="space-y-4">
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <span className="text-4xl font-bold text-gray-900 dark:text-white">
//                         12
//                       </span>
//                       <span className="text-gray-600 dark:text-gray-400 ml-2">
//                         Days
//                       </span>
//                     </div>

//                     <Flame className="w-12 h-12 text-orange-500" />
//                   </div>

//                   <div className="grid grid-cols-7 gap-2">
//                     {streakData.map((day) => (
//                       <div
//                         key={day.day}
//                         className="flex flex-col items-center gap-1"
//                       >
//                         <span className="text-xs text-gray-500 dark:text-gray-400">
//                           {day.day}
//                         </span>

//                         <div
//                           className={`w-8 h-8 rounded-full flex items-center justify-center ${
//                             day.completed
//                               ? "bg-green-500 text-white"
//                               : "bg-gray-200 dark:bg-gray-700"
//                           }`}
//                         >
//                           {day.completed && <Check size={16} />}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT COLUMN */}
//             <div className="lg:col-span-2 flex flex-col gap-8">
//               {/* Activity Chart */}
//               <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
//                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
//                   Activity Overview
//                 </h3>

//                 <div className="h-64 flex items-end justify-between gap-1">
//                   {activityData.map((item, index) => (
//                     <div
//                       key={item.month}
//                       className="flex flex-col items-center justify-end h-full w-full gap-1"
//                     >
//                       <div
//                         className={`w-full rounded-t-lg ${
//                           index === 2 ? "bg-blue-600" : "bg-blue-600/20"
//                         }`}
//                         style={{ height: `${item.value}%` }}
//                       />
//                       <span className="text-xs text-gray-500 dark:text-gray-400">
//                         {item.month}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Resume Enhancer */}
//               <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
//                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
//                   Resume AI Enhancer
//                 </h3>

//                 <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
//                   Upload your resume for AI-powered improvements.
//                 </p>

//                 <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
//                   <Upload className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-3" />

//                   <p className="text-gray-600 dark:text-gray-300">
//                     Drag & drop your resume here, or{" "}
//                     <span className="text-blue-600 dark:text-blue-400 font-semibold">
//                       browse files
//                     </span>
//                   </p>
//                 </div>

//                 <button className="w-full bg-blue-600 text-white rounded-lg py-2.5 font-semibold mt-4 hover:bg-blue-700">
//                   Enhance Resume
//                 </button>
//               </div>

//               {/* Settings */}
//               {/* <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold text-gray-900 dark:text-white">
//                     Settings
//                   </h3>
//                 </div>

//                 <div className="border-b border-gray-200 dark:border-gray-700 px-6">
//                   <nav className="flex gap-6">
//                     {["account", "preferences", "notifications"].map((tab) => (
//                       <button
//                         key={tab}
//                         onClick={() => setActiveTab(tab)}
//                         className={`shrink-0 border-b-2 px-1 pb-3 text-sm font-medium capitalize transition-colors ${
//                           activeTab === tab
//                             ? "border-blue-600 text-blue-600"
//                             : "border-transparent text-gray-500 hover:text-gray-700"
//                         }`}
//                       >
//                         {tab}
//                       </button>
//                     ))}
//                   </nav>
//                 </div>

//                 <div className="p-6 space-y-6">
//                   {activeTab === "account" && (
//                     <>
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                             Email
//                           </label>
//                           <input
//                             type="email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
//                           />
//                         </div>

//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                             Password
//                           </label>
//                           <input
//                             type="password"
//                             value="••••••••••••"
//                             readOnly
//                             className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
//                           />
//                         </div>
//                       </div>

//                       <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
//                         <div className="flex justify-between items-start">
//                           <div>
//                             <h4 className="font-semibold text-gray-900 dark:text-white">
//                               Delete Account
//                             </h4>

//                             <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                               Permanently delete your account and all your data.
//                             </p>
//                           </div>

//                           <button className="bg-red-50 text-red-600 rounded-lg px-4 py-2 font-semibold hover:bg-red-100 transition-colors flex items-center gap-2">
//                             <Trash2 size={16} /> Delete
//                           </button>
//                         </div>
//                       </div>

//                       <div className="flex justify-end gap-3 pt-4">
//                         <button className="px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100">
//                           Cancel
//                         </button>

//                         <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
//                           Save Changes
//                         </button>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div> */}
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* EDIT PROFILE MODAL */}
//       {showEditModal && (
//         <EditProfileModal
//           user={user}
//           onClose={() => setShowEditModal(false)}
//           onSave={async (formData) => {
//             try {
//               await updateProfile(formData);
//               const updated = await getProfile();
//               setUser(updated);
//               setShowEditModal(false);
//               alert("Profile updated!");
//             } catch (err) {
//               console.log(err);
//               alert("Update failed");
//             }
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default ProfilePage;

import React, { useState, useContext, useRef } from "react";
import {
  Edit3,
  Upload,
  Github,
  Linkedin,
  Award,
  Flame,
  Check,
} from "lucide-react";

import Header from "../components/Header";
import { AuthContext } from "../context/AuthContext";
import { updateProfile, getProfile } from "../api/auth";
import EditProfileModal from "../components/EditProfileModal";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { user, setUser } = useContext(AuthContext);

  const [showEditModal, setShowEditModal] = useState(false);
  const fileInputRef = useRef(null);

  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleImageSelected = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profile_image", file);

    try {
      await updateProfile(formData);
      const updated = await getProfile();
      setUser(updated);
      toast.success("Profile picture updated!");
    } catch (err) {
      toast.error("Image upload failed!");
    }
  };

  const streakData = [
    { day: "Mon", completed: true },
    { day: "Tue", completed: true },
    { day: "Wed", completed: true },
    { day: "Thu", completed: true },
    { day: "Fri", completed: true },
    { day: "Sat", completed: false },
    { day: "Sun", completed: false },
  ];

  const activityData = [
    { month: "Jan", value: 25 },
    { month: "Feb", value: 40 },
    { month: "Mar", value: 80 },
    { month: "Apr", value: 60 },
    { month: "May", value: 30 },
    { month: "Jun", value: 50 },
    { month: "Jul", value: 75 },
    { month: "Aug", value: 65 },
    { month: "Sep", value: 45 },
    { month: "Oct", value: 55 },
    { month: "Nov", value: 85 },
    { month: "Dec", value: 35 },
  ];

  return (
    <div className="min-h-screen bg-[#1A1A1C] text-white">
      <Header />

      <main className="px-4 sm:px-6 lg:px-10 py-6">
        <div className="max-w-7xl mx-auto">
          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-4xl font-black">My Profile</h1>
            <p className="text-[#A1A1A1] mt-1">
              Manage your account settings and track your progress
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-8">

              {/* PROFILE CARD */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 shadow-md">
                <div className="flex flex-col items-center text-center gap-4">

                  {/* Avatar */}
                  <div className="relative">
                    <div
                      className="w-32 h-32 rounded-full bg-cover bg-center border-4 border-[#1A1A1C] shadow-lg"
                      style={{
                        backgroundImage: `url(${
                          user?.profile_image
                            ? user.profile_image.startsWith("http")
                              ? user.profile_image
                              : "http://127.0.0.1:8000" + user.profile_image
                            : "https://api.dicebear.com/7.x/initials/svg?seed=" + (user?.full_name || user?.username)

                        })`,
                      }}
                    />

                    <button
                      onClick={handleAvatarClick}
                      className="absolute bottom-0 right-0 w-9 h-9 bg-[#FFA116] rounded-full flex items-center justify-center text-black hover:bg-[#ff8f00] transition"
                    >
                      <Edit3 size={16} />
                    </button>

                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageSelected}
                    />
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold">
                      {user?.full_name || user?.username}
                    </h2>

                    <p className="text-[#A1A1A1]">{user?.email}</p>
                    <p className="text-[#A1A1A1] text-sm">Role: {user?.role}</p>
                  </div>

                  <button
                    onClick={() => setShowEditModal(true)}
                    className="w-full bg-[#3A3A3C] hover:bg-[#4A4A4D] rounded-lg py-2.5 font-semibold transition"
                  >
                    Edit Profile
                  </button>

                  {/* SOCIAL LINKS */}
                  <div className="flex gap-4 pt-2">
                    <a
                      href={user?.github_url || "#"}
                      className="w-9 h-9 bg-[#3A3A3C] hover:bg-[#4A4A4D] rounded-lg flex items-center justify-center text-[#A1A1A1]"
                    >
                      <Github size={18} />
                    </a>

                    <a
                      href={user?.linkedin_url || "#"}
                      className="w-9 h-9 bg-[#3A3A3C] hover:bg-[#4A4A4D] rounded-lg flex items-center justify-center text-[#A1A1A1]"
                    >
                      <Linkedin size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* XP CARD */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold">XP & Level</h3>

                <div className="flex flex-col items-center gap-4 mt-4">
                  <Award className="w-16 h-16 text-[#FFA116]" />

                  <div className="w-full space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-white font-semibold">Level: Adept</span>
                      <span className="text-white">750 / 1000 XP</span>
                    </div>

                    <div className="w-full h-2 bg-[#3A3A3C] rounded-full overflow-hidden">
                      <div
                        className="h-2 bg-[#FFA116] rounded-full"
                        style={{ width: "75%" }}
                      ></div>
                    </div>

                    <p className="text-[#A1A1A1] text-sm text-center">
                      250 XP to next level
                    </p>
                  </div>
                </div>
              </div>

              {/* STREAK CARD */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold">Weekly Streak</h3>

                <div className="space-y-6 mt-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-4xl font-bold">12</span>
                      <span className="text-[#A1A1A1] ml-2">Days</span>
                    </div>

                    <Flame className="w-12 h-12 text-[#FFA116]" />
                  </div>

                  <div className="grid grid-cols-7 gap-2">
                    {streakData.map((day) => (
                      <div key={day.day} className="flex flex-col items-center gap-1">
                        <span className="text-xs text-[#A1A1A1]">{day.day}</span>

                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            day.completed ? "bg-green-600" : "bg-[#3A3A3C]"
                          }`}
                        >
                          {day.completed && <Check size={16} />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="lg:col-span-2 flex flex-col gap-8">

              {/* ACTIVITY CHART */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">Activity Overview</h3>

                <div className="h-64 flex items-end justify-between gap-1">
                  {activityData.map((item, index) => (
                    <div
                      key={item.month}
                      className="flex flex-col items-center justify-end h-full w-full"
                    >
                      <div
                        className={`w-full rounded-md ${
                          index === 2 ? "bg-[#FFA116]" : "bg-[#FFA116]/40"
                        }`}
                        style={{ height: `${item.value}%` }}
                      ></div>

                      <span className="text-xs text-[#A1A1A1] mt-1">
                        {item.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RESUME SECTION */}
              <div className="bg-[#2A2A2D] border border-[#3A3A3C] rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-2">Resume AI Enhancer</h3>

                <p className="text-[#A1A1A1] text-sm mb-4">
                  Upload your resume for AI-powered improvements.
                </p>

                <div className="border-2 border-dashed border-[#3A3A3C] rounded-lg p-8 text-center hover:border-[#FFA116] transition cursor-pointer">
                  <Upload className="w-12 h-12 text-[#A1A1A1] mx-auto mb-3" />

                  <p className="text-[#A1A1A1]">
                    Drag & drop your resume here, or{" "}
                    <span className="text-[#FFA116] font-semibold">browse files</span>
                  </p>
                </div>

                <button className="w-full bg-[#FFA116] text-black rounded-lg py-2.5 font-semibold mt-4 hover:bg-[#ff8f00] transition">
                  Enhance Resume
                </button>
              </div>

            </div>
          </div>
        </div>
      </main>

      {showEditModal && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEditModal(false)}
          onSave={async (formData) => {
            try {
              await updateProfile(formData);
              const updated = await getProfile();
              setUser(updated);
              setShowEditModal(false);
              toast.success("Profile updated!");
            } catch (err) {
              toast.error("Update failed");
            }
          }}
        />
      )}
    </div>
  );
};

export default ProfilePage;
