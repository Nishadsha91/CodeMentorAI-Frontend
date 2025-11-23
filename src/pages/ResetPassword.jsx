import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const { uid, token } = useParams();
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();

    console.log("Sending:", { uid, token });

    const res = await fetch(`http://127.0.0.1:8000/api/auth/reset-password/${uid}/${token}/`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ new_password: newPassword }),
  }
);


    const data = await res.json();

    if (res.ok) {
      setMessage("Password updated successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } else {
      console.log("Error:", data);
      setMessage(data.error || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-900 text-white p-6">
      <div className="bg-slate-800 p-6 rounded-xl shadow-xl max-w-md w-full">

        <h2 className="text-3xl font-bold mb-4 text-center">Set New Password</h2>

        <input
          type="password"
          placeholder="New password"
          className="w-full h-12 p-3 bg-slate-700 border border-slate-600 rounded"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button
          onClick={handleReset}
          className="w-full h-12 bg-indigo-600 mt-4 rounded hover:bg-indigo-700"
        >
          Update Password
        </button>

        {message && (
          <p className="text-yellow-400 mt-4 text-center">{message}</p>
        )}

      </div>
    </div>
  );
}
