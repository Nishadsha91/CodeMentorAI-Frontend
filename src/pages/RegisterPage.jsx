import React, { useState } from "react";
import { registerUser } from "../api/auth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Student");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    const formData = {
      username: email.split("@")[0],
      email: email,
      password: password,
    };

    try {
      setLoading(true);
      await registerUser(formData);
      toast.success("Account created successfully! Please login.");
      navigate("/login");
    } catch (error) {
      toast.error("Registration failed. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="font-display bg-slate-900 text-slate-50 min-h-screen ">
      <div className="flex min-h-screen lg:grid lg:grid-cols-2 r">
        {/* LEFT SIDE - Hidden on mobile */}
        <div className="hidden lg:flex relative flex-col items-start justify-center p-8 xl:p-20 bg-slate-900">
          <div className="z-10 w-full max-w-md">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Practice like an engineer.
            </h1>
            <h2 className="text-2xl lg:text-3xl xl:text-[37px] text-[#FFA116] font-bold leading-tight mt-2 lg:mt-4">
              Think like a senior.
            </h2>
          </div>

          <div className="absolute inset-0 z-0">
            <div className="absolute bottom-0 top-[10%] h-[400px] w-[400px] lg:h-[500px] lg:w-[500px] xl:h-[600px] xl:w-[600px] rounded-full bg-[#FFA116]/15 blur-3xl"></div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="flex items-center justify-center w-full p-4 sm:p-6 lg:p-8 xl:p-12 ">
          <div className="w-full max-w-md">
            <div className="bg-slate-800 py-4 px-4 sm:px-6 lg:px-8 rounded-xl shadow-2xl max-h-[95vh] overflow-y-auto no-scrollbar">
              {/* Mobile-only header for small screens */}


<div className="text-center mb-10 lg:mb-12">
  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
    Create Your Account
  </h2>

  <p className="lg:hidden mt-2 text-[15px] text-slate-400 italic">
    Join thousands of developers leveling up with CodeMentorAI.
  </p>
</div>





              <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
                {/* Name */}
                <div>
                  <label className="text-sm font-medium pb-2 block">Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="form-input w-full rounded-lg text-slate-50 border border-slate-600 bg-slate-900/70 focus:ring-2 focus:ring-[#FFA116] focus:border-[#FFA116] h-12 px-4 placeholder:text-slate-400"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-medium pb-2 block">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="form-input w-full rounded-lg text-slate-50 border border-slate-600 bg-slate-900/70 focus:ring-2 focus:ring-[#FFA116] focus:border-[#FFA116] h-12 px-4 placeholder:text-slate-400"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm font-medium pb-2 block">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="form-input w-full rounded-lg text-slate-50 border border-slate-600 bg-slate-900/70 focus:ring-2 focus:ring-[#FFA116] focus:border-[#FFA116] h-12 px-4 placeholder:text-slate-400"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="text-sm font-medium pb-2 block">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="form-input w-full rounded-lg text-slate-50 border border-slate-600 bg-slate-900/70 focus:ring-2 focus:ring-[#FFA116] focus:border-[#FFA116] h-12 px-4 placeholder:text-slate-400"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>

                {/* Role */}
                <div className="relative">
                  <label className="text-sm font-medium pb-2 block">I am a...</label>
                  <select
                    className="
                      appearance-none w-full rounded-lg text-slate-50
                      border border-slate-600 bg-slate-900/70
                      focus:ring-2 focus:ring-[#FFA116] focus:border-[#FFA116]
                      h-12 px-4 pr-10
                    "
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option className="bg-slate-800 text-slate-50">Student</option>
                    <option className="bg-slate-800 text-slate-50">Intern</option>
                    <option className="bg-slate-800 text-slate-50">Junior Developer</option>
                    <option className="bg-slate-800 text-slate-50">Senior Developer</option>
                  </select>
                  
                  <svg
                    className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full h-12 bg-[#FFA116] text-black font-semibold rounded-lg hover:bg-[#ff8f00] transition disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </button>

                {/* Footer */}
                <div className="text-center pt-2 pb-2">
                  <p className="text-sm text-slate-400">
                    Already have an account?{" "}
                    <a 
                      href="/login" 
                      className="text-[#FFA116] hover:underline font-semibold"
                    >
                      Sign In
                    </a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}