"use client";

import { useState, useEffect } from "react";

import useAppStore from "@/store/app.store";

export default function BaseHomeView() {
  const { username, setUsername, publicKeyId, isOnline } = useAppStore();

  const [inputValue, setInputValue] = useState(username);

  useEffect(() => {
    setInputValue(username);
  }, [username]);

  const handleUpdateUsername = () => {
    if (inputValue.trim()) {
      setUsername(inputValue.trim());
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4">
            Welcome to Pubky Social
          </h1>
          <p className="text-xl text-purple-300">
            A decentralized social network built on modern web standards
          </p>
        </div>

        {/* Status Indicators */}
        <div className="flex justify-center gap-4 mb-8">
          {/* Online/Offline Indicator */}
          <div
            className={`
            flex items-center space-x-2 px-4 py-2 rounded-full
            ${
              isOnline
                ? "bg-green-500 bg-opacity-20"
                : "bg-red-500 bg-opacity-20"
            }
          `}
          >
            <div
              className={`
              w-2 h-2 rounded-full animate-pulse
              ${isOnline ? "bg-green-400" : "bg-red-400"}
            `}
            ></div>

            <span className="text-xs text-white">
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 mb-8">
          <h2 className="text-white text-xl font-bold mb-4">Your Identity</h2>

          <div className="space-y-4">
            {/* Username Input */}
            <div>
              <label className="block text-purple-300 text-sm mb-2">
                Username
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleUpdateUsername();
                    }
                  }}
                  placeholder="Enter your username"
                  className="
                    flex-1
                    bg-white bg-opacity-20
                    placeholder-purple-300
                    rounded-lg
                    px-4 py-2
                    focus:outline-none
                    focus:ring-2
                    focus:ring-purple-400
                    text-stone-800
                  "
                />

                <button
                  onClick={handleUpdateUsername}
                  className="
                    bg-purple-600
                    text-white
                    px-6 py-2
                    rounded-lg
                    hover:bg-purple-700
                    transition-colors
                  "
                >
                  Save
                </button>
              </div>
            </div>

            {/* Display current username */}
            {username && (
              <div className="bg-purple-600 bg-opacity-20 rounded-lg p-4">
                <p className="text-purple-200 text-sm">
                  Current username:{" "}
                  <span className="font-bold text-white">{username}</span>
                </p>
              </div>
            )}

            {/* Display Public Key ID */}
            {publicKeyId && (
              <div>
                <label className="block text-purple-300 text-sm mb-2">
                  Your Public Key ID
                </label>
                <div className="bg-black bg-opacity-30 rounded-lg p-3">
                  <p className="text-purple-400 text-xs font-mono break-all">
                    {publicKeyId}
                  </p>
                </div>
                {/* font-mono: monospace font (for code/keys) */}
                {/* Why? Keys are technical, mono is standard */}
                {/* break-all: allows breaking long text */}
                {/* Why? Public keys are long, need to wrap */}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
