import { useEffect, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function GithubCallback() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const hasRun = useRef(false);  // ← Prevent double execution

  useEffect(() => {
    if (hasRun.current) return;  // ← skip second call
    hasRun.current = true;

    const code = new URLSearchParams(window.location.search).get("code");

    if (!code) {
      toast.error("GitHub login failed.");
      return navigate("/login", { replace: true });
    }

    async function finishGithubLogin() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/auth/github/login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        const data = await res.json();

        if (!data.access) {
          toast.error("GitHub login failed.");
          return navigate("/login");
        }

        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);

        setUser(data.user);

        toast.success("GitHub Login Successful!");
        navigate("/dashboard", { replace: true });

      } catch (err) {
        toast.error("Server error");
        navigate("/login");
      }
    }

    finishGithubLogin();
  }, []);

return (
  <div
    style={{
      background: "linear-gradient(135deg, #1a1a1a, #0f0f0f)"
    }}
    className="h-screen w-full flex flex-col items-center justify-center"
  >
    {/* Glow Spinner */}
    <div className="relative">
      <div className="absolute inset-0 rounded-full blur-xl bg-orange-500 opacity-20"></div>
      <div className="animate-spin rounded-full h-14 w-14 border-4 border-orange-500 border-t-transparent"></div>
    </div>

    <p className="text-gray-400 mt-5 text-sm tracking-wide">
      Completing Github sign-in…
    </p>
  </div>
);

}
