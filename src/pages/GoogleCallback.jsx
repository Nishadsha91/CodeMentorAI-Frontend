import { useEffect, useRef, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function GoogleCallback() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const alreadyRun = useRef(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (alreadyRun.current) return;
    alreadyRun.current = true;

    const code = new URLSearchParams(window.location.search).get("code");
    if (!code) {
      toast.error("Google login failed.");
      navigate("/login", { replace: true });
      return;
    }

    async function finish() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/auth/google/login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        const data = await res.json();

        if (!data.access) {
          toast.error("Google login failed.");
          navigate("/login", { replace: true });
          return;
        }

        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);
        localStorage.setItem("cached_user", JSON.stringify(data.user));

        setUser(data.user);

        toast.success("Google Login Successful!");
        navigate("/dashboard", { replace: true });

      } catch (e) {
        toast.error("Google login failed!");
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    }

    finish();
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
      Completing Google sign-in…
    </p>
  </div>
);



}
