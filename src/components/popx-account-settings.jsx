import React from "react";

export default function PopXAccountSettings() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="space-y-6">
          {/* Title */}
          <h1 className="text-xl font-semibold text-gray-900 text-center">
            Account Settings
          </h1>

          {/* Profile Section */}
          <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
            {/* Avatar with Camera Icon */}
            <div className="relative flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-purple-600 rounded-full p-1.5 border-2 border-white">
                <svg
                  className="w-3 h-3 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-semibold text-gray-900">
                Marry Doe
              </h2>
              <p className="text-sm text-gray-600">Marry@Gmail.Com</p>
            </div>
          </div>

          {/* Description Text */}
          <div className="text-sm text-gray-700 leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </div>
        </div>
      </div>
    </div>
  );
}
