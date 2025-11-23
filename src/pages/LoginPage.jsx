// import React, { useState, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();
//   const { login } = useContext(AuthContext);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   // localStorage.setItem("user_email", data.email);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await login({ email, password });
//       alert("Login successful!");
//       navigate("/dashboard");
//     } catch (error) {
//       alert("Invalid email or password!");
//     }

//     setLoading(false);
//   };


// const handleGoogleLogin = () => {
//   const clientId = "651311287548-240km6nsb0cc13004icfd90pca4838b2.apps.googleusercontent.com";
//   const redirectUri = "http://localhost:5173/google/callback";

//   const googleUrl =
//     "https://accounts.google.com/o/oauth2/v2/auth?" +
//     "client_id=" + clientId +
//     "&redirect_uri=" + redirectUri +
//     "&response_type=code" +
//     "&scope=openid%20email%20profile";

//   window.location.href = googleUrl;
// };


// const handleGoogleResponse = async (response) => {
//   try {
//     const { credential } = response;

//     const res = await fetch("http://127.0.0.1:8000/api/auth/google-login/", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ id_token: credential }),
//     });

//     const data = await res.json();

//     if (data.access) {
//       localStorage.setItem("access_token", data.access);
//       localStorage.setItem("refresh_token", data.refresh);

//       alert("Google Login Success!");
//       navigate("/dashboard");
//     }

//   } catch (error) {
//     alert("Google login failed!");
//   }
// };

// const handleGithubLogin = () => {
//   const clientId = "Ov23liA6Y5YXmgqTvsFo";
//   const redirectUri = "http://localhost:5173";

//   const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&scope=user:email&redirect_uri=${redirectUri}`;

//   // Open popup
//   const popup = window.open(githubAuthUrl, "githubLogin", "width=600,height=700");

//   // Listen for code
//   window.addEventListener("message", async (event) => {
//     if (event.origin !== window.location.origin) return;

//     const code = event.data.code;
//     if (!code) return;

//     try {
//       const res = await fetch("http://127.0.0.1:8000/api/auth/github-login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ code }),
//       });

//       const data = await res.json();

//       if (data.access) {
//         localStorage.setItem("access_token", data.access);
//         localStorage.setItem("refresh_token", data.refresh);

//         alert("GitHub Login Successful!");
//         navigate("/dashboard");
//       }
//     } catch (err) {
//       alert("GitHub login failed!");
//     }
//   });
// };


//   return (
//     <div className="font-body antialiased">
//       <div className="relative flex min-h-screen w-full flex-col bg-gray-100 dark:bg-slate-900 overflow-x-hidden">
//         <div className="layout-container flex h-full grow flex-col">
//           <main className="flex-1">
//             <div className="flex flex-col md:flex-row min-h-screen">

//               {/* Left Branding */}
//               <div className="hidden md:flex flex-col justify-center items-center w-full md:w-1/2 p-12 lg:p-16">
//                 <div className="max-w-md w-full">
//                   <div className="flex items-center gap-3 mb-8">
//                     <span className="font-display font-bold text-2xl text-slate-50">
//                       CodeMentorAi
//                     </span>
//                   </div>

//                   <h1 className="text-slate-50 font-display text-4xl lg:text-5xl font-bold leading-tight">
//                     Practice like an engineer. Think like a senior.
//                   </h1>
//                 </div>
//                 <div className="absolute inset-0 z-0 pointer-events-none">
//                   <div className="absolute bottom-0 left-[-15%] right-0 top-[-27%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.20),rgba(255,255,255,0))]"></div>
//                 </div>
//               </div>

//               {/* Right Login Section */}
//               <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-8 bg-[#101B33] ">
//                 <div className="w-full max-w-sm">

//                   {/* Heading */}
//                   <div className="flex flex-col gap-3 mb-8">
//                     <h2 className="text-slate-50 font-display text-4xl font-black">
//                       Welcome back
//                     </h2>
//                     <p className="text-gray-400 text-base">
//                       Log in to your account to continue.
//                     </p>
//                   </div>

//                   {/* Login Form */}
//                   <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
//                     <label className="flex flex-col">
//                       <p className="text-slate-50 text-base font-medium pb-2">
//                         Email
//                       </p>

//                       <input
//                         type="email"
//                         placeholder="you@example.com"
//                         className="form-input rounded-lg h-12 px-4 border border-slate-600 bg-slate-900 text-slate-50 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                       />
//                     </label>

//                     <label className="flex flex-col">
//                       <div className="flex justify-between pb-2">
//                         <p className="text-slate-50 text-base font-medium">Password</p>
//                         <a className="text-indigo-500 text-sm hover:underline" href="/forgot-password">
//                           Forgot password?
//                         </a>
//                       </div>

//                       <input
//                         type="password"
//                         placeholder="Enter your password"
//                         className="form-input rounded-lg h-12 p-4 border border-slate-600 bg-slate-900 text-slate-50 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                       />
//                     </label>

//                     <button
//                       type="submit"
//                       className="h-12 mt-4 rounded-lg w-full bg-indigo-500 text-white hover:bg-indigo-600 transition"
//                       disabled={loading}
//                     >
//                       {loading ? "Logging in..." : "Log In"}
//                     </button>
//                   </form>

//                   {/* Divider */}
//                   <div className="relative my-8">
//                     <div className="absolute inset-0 flex items-center">
//                       <span className="w-full border-t border-slate-600"></span>
//                     </div>
//                     <div className="relative flex justify-center text-xs uppercase">
//                       <span className="bg-slate-800 px-2 text-gray-400">
//                         or continue with
//                       </span>
//                     </div>
//                   </div>

//                   {/* OAuth Buttons */}
//                   <div className="grid grid-cols-2 gap-4">
// <button
//   type="button"
//   onClick={handleGoogleLogin}
//   className="flex items-center justify-center border border-slate-600 rounded-lg h-12 hover:bg-white/5 text-slate-50"
// >
//   <svg className="mr-2 h-5 w-5" viewBox="0 0 488 512" fill="currentColor">
//     <path d="M488 261.8C488 403.3 381.5 504 248 504..." />
//   </svg>
//   Google
// </button>



// <button
//   type="button"
//   onClick={handleGithubLogin}
//   className="flex items-center justify-center border border-slate-600 rounded-lg h-12 hover:bg-white/5 text-slate-50"
// >
//   <svg className="mr-2 h-5 w-5" viewBox="0 0 16 16" fill="currentColor">
//     <path d="M8 0C3.58 0..." />
//   </svg>
//   GitHub
// </button>

//                   </div>

                


//               <div className="text-center pt-2">
//                   <p className="text-sm text-slate-400">
//                     Don't have an account?{" "}
//                     <a href="/register" className="font-medium text-primary hover:underline">
//                       Sign Up
//                     </a>
//                   </p>
//                 </div>

//                 </div>
//               </div>

//             </div>
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getProfile } from "../api/auth";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";


export default function Login() {
  const navigate = useNavigate();
  const { login, setUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);





  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login({ email, password });
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error("Invalid email or password!");
    }

    setLoading(false);
  };

const handleGoogleLogin = () => {
  const clientId =
    "651311287548-240km6nsb0cc13004icfd90pca4838b2.apps.googleusercontent.com";

  const redirectUri = "http://localhost:5173/google/callback";


  const googleUrl =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    "client_id=" + clientId +
    "&redirect_uri=" + redirectUri +
    "&response_type=code" +
    "&scope=openid%20email%20profile" +
    "&prompt=select_account";

  window.location.href = googleUrl;
};


 const handleGithubLogin = () => {
  const clientId = "Ov23liA6Y5YXmgqTvsFo";
  const redirectUri = "http://localhost:5173/github/callback";

  const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&scope=user:email&redirect_uri=${redirectUri}`;


  window.location.href = githubAuthUrl;
};


  return (
    <div className="min-h-screen w-full flex bg-[#0f172a] text-gray-200">
      {/* LEFT HALF BRANDING */}
      <div className="hidden md:flex flex-col justify-center px-14 w-1/2 relative">
        <h1 className="text-6xl font-black text-[#FFA116] drop-shadow-md">
          CodeMentorAI
        </h1>
        <p className="text-gray-400 mt-4 text-xl leading-relaxed max-w-md">
          Practice like an engineer.
          Think like a senior.
          Become unstoppable.
        </p>

        <div className="absolute left-0 top-0 w-[600px] h-[600px] bg-[#FFA116]/10 blur-3xl rounded-full pointer-events-none"></div>
      </div>

      {/* RIGHT HALF LOGIN FORM */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-8 bg-[#111827] border-l border-[#1f2937]">
        <div className="w-full max-w-sm">
          <h2 className="text-3xl font-bold text-gray-100">Welcome back</h2>
          <p className="text-gray-400 mt-1">Log in to your account to continue.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
            {/* EMAIL */}
            <div>
              <label className="block text-gray-300 mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="
                  w-full h-12 px-4 rounded-lg bg-[#1f2937] border border-[#334155]
                  text-gray-100 placeholder-gray-500
                  focus:ring-2 focus:ring-[#FFA116] outline-none
                "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-gray-300">Password</label>
                <a href="/forgot-password" className="text-[#FFA116] text-sm hover:underline">
                  Forgot password?
                </a>
              </div>

              <input
                type="password"
                placeholder="Enter your password"
                className="
                  w-full h-12 px-4 rounded-lg bg-[#1f2937] border border-[#334155]
                  text-gray-100 placeholder-gray-500
                  focus:ring-2 focus:ring-[#FFA116] outline-none
                "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full h-12 bg-[#FFA116] text-black font-semibold rounded-lg
                hover:bg-[#ff8f00] transition
              "
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-[#334155]"></span>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#111827] px-2 text-gray-400">or continue with</span>
            </div>
          </div>

<div className="grid grid-cols-2 gap-4">

  {/* Google Button */}
  <button
    onClick={handleGoogleLogin}
    className="
      flex items-center justify-center gap-2 h-12 rounded-lg
      border border-[#334155]
      text-gray-200 hover:bg-[#1f2937] transition
    "
  >
    <FcGoogle size={24} />
    Google
  </button>

  {/* GitHub Button */}
  <button
    onClick={handleGithubLogin}
    className="
      flex items-center justify-center gap-2 h-12 rounded-lg
      border border-[#334155]
      text-gray-200 hover:bg-[#1f2937] transition
    "
  >
    <FaGithub size={22} className="text-white" />
    GitHub
  </button>
  
</div>


          <p className="text-center text-gray-400 text-sm mt-6">
            Don’t have an account?{" "}
            <a href="/register" className="text-[#FFA116] hover:underline font-semibold">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
