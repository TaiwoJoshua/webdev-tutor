import React from "react";
import type { Week, Session } from "../data/courseData";

interface Props {
  weeks: Week[];
  selectedWeek: Week | null;
  selectedSession: Session | null;
  onSelectWeek: (week: Week) => void;
  onSelectSession: (session: Session, week: Week) => void;
  isOpen: boolean;
  onClose: () => void;
}

const sessionColors: Record<string, string> = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
};

const Sidebar: React.FC<Props> = ({
  weeks,
  selectedWeek,
  selectedSession,
  onSelectWeek,
  onSelectSession,
  isOpen,
  onClose,
}) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-slate-200 z-40 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="bg-linear-to-br from-indigo-800 to-purple-800 px-5 py-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">🎓</span>
              <span className="text-white font-extrabold text-lg leading-tight">WebDev Tutor</span>
            </div>
            <p className="text-indigo-300 text-xs">Interactive Web Course</p>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-white/60 hover:text-white text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {weeks.map((week) => {
            const isWeekSelected = selectedWeek?.id === week.id;
            return (
              <div key={week.id} className="mb-1">
                {/* Week header */}
                <button
                  onClick={() => { onSelectWeek(week); onClose(); }}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-all ${
                    isWeekSelected
                      ? "bg-indigo-50 border-l-4 border-indigo-500"
                      : "hover:bg-slate-50 border-l-4 border-transparent"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      isWeekSelected
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {week.id}
                  </div>
                  <div className="min-w-0">
                    <div className={`text-xs font-semibold uppercase tracking-wider ${
                      isWeekSelected ? "text-indigo-600" : "text-slate-400"
                    }`}>
                      Week {week.id}
                    </div>
                    <div className={`text-sm font-bold truncate ${
                      isWeekSelected ? "text-indigo-800" : "text-slate-700"
                    }`}>
                      {week.title}
                    </div>
                  </div>
                </button>

                {/* Sessions under this week */}
                {isWeekSelected && (
                  <div className="ml-4 border-l border-slate-200 pl-3 pb-2">
                    {week.sessions.map((session) => {
                      const isSelected = selectedSession?.id === session.id;
                      sessionColors[session.color]; // color lookup kept for future use
                      return (
                        <button
                          key={session.id}
                          onClick={() => { onSelectSession(session, week); onClose(); }}
                          className={`w-full text-left px-3 py-2.5 rounded-xl mb-1 transition-all flex items-center gap-2.5 ${
                            isSelected
                              ? "bg-indigo-600 text-white shadow-md"
                              : "hover:bg-slate-100 text-slate-600"
                          }`}
                        >
                          <span className={`text-lg shrink-0`}>{session.icon}</span>
                          <div className="min-w-0">
                            <div className={`text-xs font-semibold ${isSelected ? "text-indigo-200" : "text-slate-400"}`}>
                              {session.title}
                            </div>
                            <div className={`text-sm font-bold truncate ${isSelected ? "text-white" : "text-slate-700"}`}>
                              {session.subtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}

                    {/* Assignment link */}
                    {week.assignment && (
                      <div className="px-3 py-2 mt-1">
                        <div className="flex items-center gap-2 text-amber-600 text-xs font-semibold">
                          <span>📝</span>
                          <span>Assignment</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom info */}
        <div className="border-t border-slate-200 px-4 py-3 bg-slate-50">
          <p className="text-xs text-slate-400 text-center">
            📚 Web Development Fundamentals
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
