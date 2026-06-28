import React, { useState } from "react";
import type { Session, Week } from "../data/courseData";
import ContentRenderer from "./ContentRenderer";
import { exportSessionPDF } from "../utils/pdfExport";

interface Props {
  session: Session;
  week: Week;
  onBack: () => void;
}

const colorMap: Record<string, { bg: string; border: string; badge: string; text: string; btn: string }> = {
  blue: {
    bg: "from-blue-600 to-indigo-700",
    border: "border-blue-200",
    badge: "bg-blue-100 text-blue-700",
    text: "text-blue-700",
    btn: "bg-blue-600 hover:bg-blue-700",
  },
  purple: {
    bg: "from-purple-600 to-indigo-700",
    border: "border-purple-200",
    badge: "bg-purple-100 text-purple-700",
    text: "text-purple-700",
    btn: "bg-purple-600 hover:bg-purple-700",
  },
  green: {
    bg: "from-green-600 to-teal-700",
    border: "border-green-200",
    badge: "bg-green-100 text-green-700",
    text: "text-green-700",
    btn: "bg-green-600 hover:bg-green-700",
  },
};

const SessionView: React.FC<Props> = ({ session, week, onBack }) => {
  const [exporting, setExporting] = useState(false);
  const colors = colorMap[session.color] || colorMap.blue;

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportSessionPDF(session, week);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Session Hero Header */}
      <div className={`bg-linear-to-br ${colors.bg} text-white`}>
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6 text-sm font-medium"
          >
            <span>←</span>
            <span>Back to Week {week.id} Overview</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{session.icon}</span>
                <div>
                  <div className="text-white/60 text-sm font-semibold uppercase tracking-widest">
                    Week {week.id} · {session.title}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    {session.subtitle}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  ⏱ {session.duration}
                </span>
                <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {session.topics.length} Topics
                </span>
              </div>
            </div>

            {/* Export Button */}
            <button
              onClick={handleExport}
              disabled={exporting}
              className="flex items-center gap-2 bg-white text-slate-800 font-bold px-5 py-3 rounded-xl hover:bg-slate-100 transition-all shadow-lg text-sm disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
            >
              {exporting ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Generating PDF...
                </>
              ) : (
                <>
                  <span>📄</span>
                  Export PDF Notes
                </>
              )}
            </button>
          </div>

          {/* Topics chips */}
          <div className="mt-6 pt-5 border-t border-white/20">
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
              Topics Covered
            </p>
            <div className="flex flex-wrap gap-2">
              {session.topics.map((topic, i) => (
                <span
                  key={i}
                  className="bg-white/15 border border-white/20 text-white text-xs px-3 py-1.5 rounded-full"
                >
                  ✓ {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        <ContentRenderer blocks={session.content} />

        {/* Bottom export prompt */}
        <div className="mt-12 bg-linear-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1">
            <h3 className="font-bold text-slate-800 text-lg mb-1">📄 Download Session Notes</h3>
            <p className="text-slate-600 text-sm">
              Export these notes as a well-formatted PDF to study offline or share with fellow students.
            </p>
          </div>
          <button
            onClick={handleExport}
            disabled={exporting}
            className={`flex items-center gap-2 ${colors.btn} text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md text-sm disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap`}
          >
            {exporting ? (
              <>
                <span className="animate-spin">⏳</span>
                Generating...
              </>
            ) : (
              <>
                <span>⬇️</span>
                Download PDF
              </>
            )}
          </button>
        </div>

        {/* Navigation bottom */}
        <div className="mt-6 flex justify-start">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-medium text-sm"
          >
            ← Back to Week Overview
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionView;
