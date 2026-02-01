import React from "react";

export default function PopXWelcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-end justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center space-y-6">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900">Welcome to PopX</h1>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>

          {/* Buttons */}
          <div className="space-y-3 pt-4">
            {/* Create Account Button */}
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 px-6 rounded-lg transition-colors duration-200 shadow-md">
              Create Account
            </button>

            {/* Login Button */}
            <button className="w-full bg-purple-200 hover:bg-purple-300 text-gray-900 font-semibold py-3.5 px-6 rounded-lg transition-colors duration-200">
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
