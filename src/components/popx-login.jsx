import React, { useState } from "react";
import FloatingLabelInput from "./floating-label-input";

export default function PopXLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt with:", { email, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="space-y-6">
          {/* Title */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Signin to your</h1>
            <h1 className="text-2xl font-bold text-gray-900">PopX account</h1>
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            {/* Email Input */}
            <FloatingLabelInput
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              label="Email Address"
              placeholder="Enter email address"
              required
              className="pt-2"
            />

            {/* Password Input */}
            <FloatingLabelInput
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              label="Password"
              placeholder="Enter password"
              required
              className="pt-2"
            />

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gray-300 hover:bg-gray-400 text-white font-semibold py-3.5 px-6 rounded-lg transition-colors duration-200 mt-2"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
