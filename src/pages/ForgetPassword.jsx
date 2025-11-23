import React, { useState, useEffect } from "react";

export default function ForgetPassword() {
  const savedEmail = localStorage.getItem("user_email"); // saved at login
  const [email, setEmail] = useState(savedEmail || "");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:8000/api/auth/forgot-password/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }), // auto email if logged in
    });

    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-900 text-white p-6">
      <div className="bg-slate-800 p-6 rounded-xl shadow-xl max-w-md w-full">

        <h2 className="text-3xl font-bold mb-4 text-center">Reset Password</h2>

        {savedEmail && (
          <p className="mb-4 text-gray-300">
            A reset link will be sent to:
            <br />
            <span className="font-bold">{savedEmail}</span>
          </p>
        )}

        {!savedEmail && (
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full h-12 p-3 rounded bg-slate-700 border border-slate-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        )}

        <button
          onClick={handleSubmit}
          className="w-full h-12 bg-indigo-600 rounded mt-4 hover:bg-indigo-700"
        >
          Send Reset Link
        </button>

        {message && (
          <p className="text-green-400 mt-4 text-center">{message}</p>
        )}

      </div>
    </div>
  );
}
