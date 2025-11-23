import React, { useEffect } from "react";
import { motion } from "framer-motion";
import {BarChart3,Brain,Target,LogIn,Users,ChevronRight,Zap,CheckCircle,Video,GitBranch,BarChart3 as BarChart,MessageCircle,Shield} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

// Variants for staggered animations
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const cardHover = { scale: 1.03, translateY: -6 };

const PublicDashboardPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (token) {
      navigate("/dashboard"); // redirect logged-in user
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 text-gray-900">

      {/* ------------------ NAVBAR ------------------ */}
      <nav className="flex justify-between items-center px-6 lg:px-8 py-4 bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50">
        <div className="flex items-center ">
          <img
            src="/CodeLogo.png"
            alt="CodeMentor AI Logo"
            className="w-11 h-11 object-contain drop-shadow-md rounded-lg"
          />
          <div className="flex flex-col">
            <h1 className="text-lg lg:text-2xl font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
              CodeMentor AI
            </h1>
            <p className="text-xs text-gray-500 leading-tight">Intelligent Coding Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-gray-600 font-medium">
          <a href="#features" className="hidden sm:inline-flex hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-200 rounded">Features</a>
          <a href="#interview" className="hidden sm:inline-flex hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-200 rounded">Interviews</a>
          <a href="#progression" className="hidden md:inline-flex hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-200 rounded">Career Path</a>

          <Link
            to="/login"
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-semibold text-sm lg:text-base focus:outline-none focus:ring-4 focus:ring-blue-200"
            aria-label="Start practicing with CodeMentor AI"
          >
            <LogIn size={18} aria-hidden />
            <span>Start Practicing</span>
          </Link>
        </div>
      </nav>

      {/* ------------------ HERO ------------------ */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-6 lg:px-10 py-16 lg:py-20 max-w-7xl mx-auto">
        <motion.div
          className="lg:w-1/2 space-y-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium border border-blue-200">
            
            <span>AI-Powered Engineering Interview Platform</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl lg:text-5xl xl:text-7xl font-bold leading-tight">
            Think Like a
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent block"> Senior Engineer</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg lg:text-xl text-gray-600 leading-relaxed">
            Master technical interviews with AI-driven feedback on your engineering thinking, communication clarity, and problem-solving approach not just code correctness.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/login"
              className="group flex items-center justify-center gap-3 w-full sm:w-fit px-8 py-4 bg-gradient-to-r from-blue-700 to-indigo-900 text-white rounded-xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 text-lg font-semibold focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Start Free Trial
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center relative">
          {/* Animated gradient glow behind the preview card (subtle and premium) */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.35, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
            className="absolute -inset-6 rounded-3xl"
            style={{
              background:
                "linear-gradient(90deg, rgba(59,130,246,0.12), rgba(99,102,241,0.16), rgba(139,92,246,0.12))",
              filter: "blur(40px)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 lg:p-8 w-full max-w-md z-10"
            role="group"
          >
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-4 border border-indigo-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <span className="text-sm font-bold text-indigo-600">Live AI Interview • Senior Level</span>
              </div>

              <motion.div whileHover={cardHover} className="bg-white rounded-2xl p-4 shadow-md border border-gray-100">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex-shrink-0 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">"Design Twitter at 10B daily tweets. Where do you start?"</p>
                    <div className="flex gap-2 mt-2">
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">System Design</span>
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium">Scalability</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div whileHover={cardHover} className="mt-4 bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-2xl p-4 border border-emerald-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                  <div>
                    <p className="font-bold text-gray-800">Real-time Feedback</p>
                    <p className="text-sm text-gray-600">Approach: 9.2 • Communication: 8.8 • Depth: 9.5</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------ CORE FEATURES ------------------ */}
      <section id="features" className="px-6 lg:px-10 py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Beyond Code Correctness</h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Traditional platforms test if your code works. We evaluate how you think, communicate, and solve real engineering problems.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            {[
              {
                icon: <Brain className="w-7 h-7 lg:w-8 lg:h-8" />,
                title: "Engineering Thinking Analysis",
                description: "AI evaluates your problem-solving approach, not just the solution. Get feedback on logic, optimization, and best practices.",
                features: ["Approach Quality", "Optimization", "Best Practices"],
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: <MessageCircle className="w-7 h-7 lg:w-8 lg:h-8" />,
                title: "Communication Evaluation",
                description: "Practice explaining your reasoning. AI analyzes clarity, structure, and technical communication skills.",
                features: ["Clarity Score", "Explanation Structure", "Technical Communication"],
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: <Video className="w-7 h-7 lg:w-8 lg:h-8" />,
                title: "Real Interview Simulation",
                description: "Mock interviews with audio/video recording. Time pressure, follow-up questions, and realistic scenarios.",
                features: ["Time Pressure", "Follow-up Questions", "Real-time Feedback"],
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: <GitBranch className="w-7 h-7 lg:w-8 lg:h-8" />,
                title: "Pair Programming",
                description: "Real-time collaborative coding with other developers. Practice technical communication and teamwork.",
                features: ["Live Collaboration", "Code Synchronization", "Team Problem Solving"],
                color: "from-orange-500 to-red-500",
              },
              {
                icon: <BarChart className="w-7 h-7 lg:w-8 lg:h-8" />,
                title: "Career Path Progression",
                description: "Structured levels from Beginner to Lead Engineer with role-specific challenges and skill validation.",
                features: ["Level Progression", "Skill Badges", "Role Preparation"],
                color: "from-indigo-500 to-blue-500",
              },
              {
                icon: <Target className="w-7 h-7 lg:w-8 lg:h-8" />,
                title: "Weakness Detection",
                description: "Advanced analytics identify patterns in your problem-solving approach and communication gaps.",
                features: ["Pattern Analysis", "Gap Identification", "Personalized Focus"],
                color: "from-teal-500 to-blue-500",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -6 }}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 cursor-pointer"
                role="button"
                tabIndex={0}
                aria-pressed="false"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    // handle keyboard activation if needed
                  }
                }}
              >
                <div className={`w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center text-white mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg lg:text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4 text-sm lg:text-base">{feature.description}</p>
                <div className="flex flex-wrap gap-2">
                  {feature.features.map((feat, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full border border-gray-200">
                      {feat}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ------------------ INTERVIEW PLATFORM DEMO ------------------ */}
      <section id="interview" className="px-6 lg:px-10 py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">AI-Powered Interview Platform</h2>
            <p className="text-lg lg:text-xl text-blue-200">Experience the future of technical interview preparation</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
              <div className="flex items-center gap-4 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Real-time Code Analysis</h4>
                  <p className="text-blue-200">AI evaluates your approach while you code, providing instant feedback</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Video className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Video Interview Simulation</h4>
                  <p className="text-blue-200">Practice with realistic video interviews and communication evaluation</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Pair Programming</h4>
                  <p className="text-blue-200">Collaborate with other developers in real-time coding sessions</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-3xl shadow-2xl p-6 lg:p-8">
              <div className="bg-gray-900 rounded-2xl p-4 lg:p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 bg-red-400 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <div className="flex-1 text-center">
                    <span className="text-sm font-medium text-white">Live Interview Session</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <Brain className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white font-medium">AI Interviewer</span>
                    </div>
                    <p className="text-gray-300 text-sm">"Walk me through your approach to designing a scalable URL shortening service..."</p>
                  </div>

                  <div className="bg-blue-600/20 rounded-lg p-4 border border-blue-500/30">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-green-400 text-sm font-medium">Feedback Ready</span>
                    </div>
                    <p className="text-gray-300 text-xs">Communication: 8.5/10 • System Design: 7/10 • Scalability: 9/10</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------ PROGRESSION SYSTEM ------------------ */}
      <section id="progression" className="px-6 lg:px-10 py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Structured Career Progression</h2>
            <p className="text-lg lg:text-xl text-gray-600">Advance through engineering levels with validated skills</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {[
              { level: "Junior", xp: "0-1k", color: "from-gray-400 to-gray-600", role: "Foundation Skills" },
              { level: "Mid-Level", xp: "1k-3k", color: "from-blue-400 to-blue-600", role: "Problem Solving" },
              { level: "Senior", xp: "3k-7k", color: "from-purple-400 to-purple-600", role: "System Design" },
              { level: "Lead", xp: "7k+", color: "from-orange-400 to-orange-600", role: "Architecture" },
            ].map((stage, index) => (
              <motion.div whileHover={{ scale: 1.06, y: -6 }} key={index} className="text-center group">
                <div className={`w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-r ${stage.color} rounded-2xl flex items-center justify-center text-white font-bold text-base lg:text-lg mx-auto mb-3 lg:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {stage.level.split("-")[0]}
                </div>
                <h3 className="font-bold text-gray-900 text-sm lg:text-base mb-1 lg:mb-2">{stage.level} Engineer</h3>
                <p className="text-xs lg:text-sm text-gray-600 mb-1">{stage.role}</p>
                <p className="text-xs text-gray-500">{stage.xp} XP</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------ CTA SECTION ------------------ */}
      <section className="px-6 lg:px-10 py-16 lg:py-20 bg-gradient-to-br from-indigo-700 via-blue-900 to-slate-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl lg:text-4xl font-bold mb-6">Ready for Your Next Technical Interview?</motion.h2>
          <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-lg lg:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of developers who are landing their dream jobs with AI-powered interview preparation
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register" className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105 shadow-lg w-full sm:w-auto text-center focus:outline-none focus:ring-4 focus:ring-white/30">
              Start Free Trial
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 lg:gap-8 mt-8 text-blue-200 text-sm">
            <div className="flex items-center gap-2 justify-center">
              <CheckCircle size={16} />
              <span>7-day free trial</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <Shield size={16} />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <Users size={16} />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------ FOOTER ------------------ */}
      <footer className="bg-gradient-to-br from-slate-900 to-gray-900 text-white pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">© 2025 CodeMentor AI. All rights reserved.</div>
              <div className="flex gap-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicDashboardPage;
