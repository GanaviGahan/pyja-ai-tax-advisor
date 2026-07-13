"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    alert(`Welcome ${email}`);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          PYJA AI Tax Advisor
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Login to Continue
        </p>

        <div className="mt-8">

          <label className="font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-2 rounded-lg border p-3 outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

        </div>

        <div className="mt-5">

          <label className="font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mt-2 rounded-lg border p-3 outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

        </div>

        <button
          onClick={handleLogin}
          className="mt-8 w-full rounded-lg bg-blue-700 p-3 text-white hover:bg-blue-800 transition"
        >
          Login
        </button>

      </div>
    </main>
  );
}