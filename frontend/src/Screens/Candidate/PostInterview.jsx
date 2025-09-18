import React from "react";
import { useNavigate } from "react-router-dom";

const PostInterview = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden p-4 text-center">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10"></div>

      {/* Background glows */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-indigo-600/20 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-emerald-600/20 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse"></div>

      {/* Card container */}
      <div className="relative w-full max-w-lg bg-slate-900/70 backdrop-blur-md rounded-2xl border border-slate-800/50 shadow-2xl p-10 z-10">
        <div className="flex flex-col items-center space-y-6">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-800 rounded-2xl shadow-inner">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-emerald-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 
                1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          {/* Thank you text */}
          <h1 className="text-4xl font-bold text-slate-100">
            🎉 Thank You!
          </h1>
          <p className="text-slate-400 text-lg">
            Your interview has been successfully submitted.
          </p>

          {/* Button */}
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20"
          >
            🏠 Go to Homepage
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostInterview;
