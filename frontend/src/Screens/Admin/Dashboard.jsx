import React, { useState, useEffect } from "react";
import { getCompletedInterviews } from "../../api/Services/Candidate.jsx";
import { useParams, useNavigate } from "react-router-dom"; 
import Table from "./components/Table.jsx";
import BackgroundGlow from "./components/BackgroundGlow.jsx";
import LogsModal from "./components/LogsModal.jsx";
import { removeCookieItem } from "../../Utils/cookies-helpers.js";

// Main AdminDashboard Component
const AdminDashboard = () => {
  const [completedCandidates, setCompletedCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showLogsModal, setShowLogsModal] = useState(false);
  const [selectedCandidateLogs, setSelectedCandidateLogs] = useState([]);
  const { adminId } = useParams();
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    removeCookieItem("token");
    navigate("/");
  };

  // Fetch completed interviews
  const fetchCompletedInterviews = async () => {
    try {
      const response = await getCompletedInterviews();
      setCompletedCandidates(response.data?.candidates || []);
    } catch (e) {
      console.error("Error fetching completed interviews:", e);
    }
  };

  useEffect(() => {
    fetchCompletedInterviews();
  }, [adminId]);

  const viewDetails = (candidate) => {
    setSelectedCandidate(candidate);
    setSelectedCandidateLogs([]);
    setShowLogsModal(true);
  };

  const getScoreColor = (score) => {
    if (typeof score === "string") return "text-emerald-500";
    if (score >= 90) return "text-emerald-500";
    if (score >= 80) return "text-amber-500";
    if (score >= 70) return "text-orange-500";
    return "text-rose-500";
  };

  const getScoreBgColor = (score) => {
    if (typeof score === "string") return "bg-emerald-500/10";
    if (score >= 90) return "bg-emerald-500/10";
    if (score >= 80) return "bg-amber-500/10";
    if (score >= 70) return "bg-orange-500/10";
    return "bg-rose-500/10";
  };

  const getEventColor = (type) => {
    switch (type) {
      case "warning":
        return "text-amber-500";
      case "info":
        return "text-blue-400";
      default:
        return "text-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-200 relative overflow-hidden p-4 sm:p-6 md:p-8">
      <BackgroundGlow />

      {/* Header with Logout */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Interview Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Monitor candidate interviews
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2.5 rounded-lg border border-slate-700 shadow-sm transition flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          Logout
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700/50 shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-slate-400 text-sm font-medium">Completed Interviews</h2>
              <p className="text-2xl font-semibold mt-1">{completedCandidates.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Completed Interviews Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 shadow overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-700/50">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Completed Interviews
          </h2>
        </div>
        <div className="p-2">
          <Table
            title="Completed Interviews"
            data={completedCandidates}
            columns={[
              { key: "name", label: "Candidate Name" },
              { key: "interviewDate", label: "Date" },
              { key: "integrityScore", label: "Score" },
              { key: "duration", label: "Duration" },
            ]}
            showDetailsButton={true}
            onViewDetails={viewDetails}
            getScoreColor={getScoreColor}
            getScoreBgColor={getScoreBgColor}
          />
        </div>
      </div>

      {/* Logs Modal */}
      <LogsModal
        show={showLogsModal}
        onClose={() => setShowLogsModal(false)}
        candidate={selectedCandidate}
        logs={selectedCandidateLogs}
        getScoreColor={getScoreColor}
        getEventColor={getEventColor}
      />
    </div>
  );
};

export default AdminDashboard;
