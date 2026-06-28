import React, { useState } from "react";
import { courseData } from "./data/courseData";
import type { Week, Session } from "./data/courseData";
import Sidebar from "./components/Sidebar";
import WeekOverview from "./components/WeekOverview";
import SessionView from "./components/SessionView";

type View = "week" | "session";

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState<Week>(courseData[0]);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [view, setView] = useState<View>("week");

  const handleSelectWeek = (week: Week) => {
    setSelectedWeek(week);
    setSelectedSession(null);
    setView("week");
  };

  const handleSelectSession = (session: Session, week?: Week) => {
    if (week) setSelectedWeek(week);
    setSelectedSession(session);
    setView("session");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToWeek = () => {
    setSelectedSession(null);
    setView("week");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        weeks={courseData}
        selectedWeek={selectedWeek}
        selectedSession={selectedSession}
        onSelectWeek={handleSelectWeek}
        onSelectSession={handleSelectSession}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Nav Bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect y="3" width="20" height="2" rx="1" />
              <rect y="9" width="20" height="2" rx="1" />
              <rect y="15" width="20" height="2" rx="1" />
            </svg>
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm min-w-0">
            <button
              onClick={() => handleSelectWeek(selectedWeek)}
              className="text-slate-500 hover:text-indigo-600 font-medium transition-colors shrink-0"
            >
              Week {selectedWeek.id}
            </button>
            {selectedSession && (
              <>
                <span className="text-slate-300">/</span>
                <span className="text-slate-800 font-bold truncate">
                  {selectedSession.subtitle}
                </span>
              </>
            )}
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Session navigation arrows */}
            {view === "session" && selectedSession && (
              <div className="flex items-center gap-1">
                {(() => {
                  const sessions = selectedWeek.sessions;
                  const currentIdx = sessions.findIndex(
                    (s) => s.id === selectedSession.id
                  );
                  const prev = sessions[currentIdx - 1];
                  const next = sessions[currentIdx + 1];
                  return (
                    <>
                      <button
                        onClick={() => prev && handleSelectSession(prev)}
                        disabled={!prev}
                        className="p-2 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 text-slate-600 transition-colors text-sm font-bold"
                        title="Previous session"
                      >
                        ← Prev
                      </button>
                      <button
                        onClick={() => next && handleSelectSession(next)}
                        disabled={!next}
                        className="p-2 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 text-slate-600 transition-colors text-sm font-bold"
                        title="Next session"
                      >
                        Next →
                      </button>
                    </>
                  );
                })()}
              </div>
            )}

            <a
              href="https://code.visualstudio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-lg transition-colors"
            >
              <span>⚡</span>
              Get VS Code
            </a>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          {view === "week" ? (
            <WeekOverview
              week={selectedWeek}
              onSelectSession={(session) => handleSelectSession(session)}
            />
          ) : (
            selectedSession && (
              <SessionView
                session={selectedSession}
                week={selectedWeek}
                onBack={handleBackToWeek}
              />
            )
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
