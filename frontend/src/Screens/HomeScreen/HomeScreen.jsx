import React from "react";
import { useNavigate } from "react-router-dom";

const HomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-slate-200 relative overflow-hidden p-4">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10"></div>
      
      {/* Background glows */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-indigo-600/20 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-emerald-600/20 rounded-full mix-blend-soft-light filter blur-3xl animate-pulse"></div>

      {/* Main content */}
      <div className="text-center max-w-3xl mx-auto z-10">
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
          Interview<span className="text-indigo-500">Proctor</span>
          <span className="text-emerald-500">AI</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Advanced AI-powered proctoring for secure and fair online interviews
        </p>

     

        {/* Button Container */}
        <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-2xl border border-slate-800/50 shadow-xl">
          <h2 className="text-2xl font-semibold mb-6">Get Started</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            {/* Admin Login */}
            <button
              onClick={() => navigate("/admin-login")}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-lg font-medium rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Admin Portal
            </button>

            {/* Candidate */}
            <button
              onClick={() => navigate("/candidate")}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-lg font-medium rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
              Start Interview
            </button>
          </div>
        </div>
           {/* Feature highlights */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 pt-10">
          <div className="bg-slate-900/50 backdrop-blur-sm p-5 rounded-xl border border-slate-800/50">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-500/10 rounded-xl mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Secure Monitoring</h3>
            <p className="text-slate-400 text-sm">Real-time integrity scoring and behavior analysis</p>
          </div>
          
          <div className="bg-slate-900/50 backdrop-blur-sm p-5 rounded-xl border border-slate-800/50">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500/10 rounded-xl mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Instant Results</h3>
            <p className="text-slate-400 text-sm">Comprehensive reports available immediately after interviews</p>
          </div>
          
          <div className="bg-slate-900/50 backdrop-blur-sm p-5 rounded-xl border border-slate-800/50">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-xl mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Live Dashboard</h3>
            <p className="text-slate-400 text-sm">Monitor multiple interviews simultaneously in real-time</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;