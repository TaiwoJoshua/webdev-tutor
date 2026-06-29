import React from "react";
import type { Week, Session } from "../data/courseData";

interface Props {
  week: Week;
  onSelectSession: (session: Session) => void;
}

const sessionColorMap: Record<string, { gradient: string; iconBg: string; border: string; tag: string }> = {
  blue: {
    gradient: "from-blue-500 to-indigo-600",
    iconBg: "bg-blue-100",
    border: "border-blue-200 hover:border-blue-400",
    tag: "bg-blue-100 text-blue-700",
  },
  purple: {
    gradient: "from-purple-500 to-indigo-600",
    iconBg: "bg-purple-100",
    border: "border-purple-200 hover:border-purple-400",
    tag: "bg-purple-100 text-purple-700",
  },
  green: {
    gradient: "from-green-500 to-teal-600",
    iconBg: "bg-green-100",
    border: "border-green-200 hover:border-green-400",
    tag: "bg-green-100 text-green-700",
  },
};

const WeekOverview: React.FC<Props> = ({ week, onSelectSession }) => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
      {/* Week Hero */}
      <div className="bg-linear-to-br from-indigo-800 via-indigo-700 to-purple-800 text-white">
        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 rounded-xl px-4 py-1.5 text-sm font-bold tracking-wide">
              Week {week.id}
            </div>
            <div className="bg-white/10 rounded-xl px-3 py-1.5 text-sm text-white/70">
              {week.sessions.length} Sessions
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight">
            {week.title}
          </h1>
          <p className="text-indigo-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            {week.description}
          </p>

          {/* Progress indicator */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex gap-1">
              {week.sessions.map((_, i) => (
                <div key={i} className="w-8 h-1.5 bg-white/30 rounded-full"></div>
              ))}
            </div>
            <span className="text-white/50 text-xs">{week.sessions.length} sessions to complete</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Sessions Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-1">📚 Sessions</h2>
          <p className="text-slate-500 text-sm mb-6">Click on a session to dive into the tutorial content.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {week.sessions.map((session) => {
              const colors = sessionColorMap[session.color] || sessionColorMap.blue;
              return (
                <button
                  key={session.id}
                  onClick={() => onSelectSession(session)}
                  className={`text-left bg-white border-2 ${colors.border} rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col`}
                >
                  {/* Card header */}
                  <div className={`bg-linear-to-r ${colors.gradient} p-5 relative overflow-hidden`}>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-20 group-hover:opacity-30 transition-opacity">
                      {session.icon}
                    </div>
                    <div className="flex items-center gap-3 relative z-10">
                      <div className={`w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl`}>
                        {session.icon}
                      </div>
                      <div>
                        <div className="text-white/70 text-xs font-semibold uppercase tracking-widest">
                          {session.title}
                        </div>
                        <div className="text-white font-bold text-lg leading-tight">
                          {session.subtitle}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 relative z-10">
                      <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        ⏱ {session.duration}
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>

                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                      Topics Covered
                    </p>
                    <ul className="space-y-1.5">
                      {session.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="text-indigo-400 mt-0.5 shrink-0">✓</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${colors.tag}`}>
                        {session.content.length} Content Blocks
                      </span>
                      <span className="text-indigo-600 text-sm font-bold group-hover:translate-x-1 transition-transform inline-block">
                        Start Session →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Assignment Card */}
        {week.assignment && (
          <div className="bg-linear-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl overflow-hidden">
            <div className="bg-linear-to-r from-amber-500 to-orange-500 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📝</span>
                <div>
                  <div className="text-amber-100 text-xs font-semibold uppercase tracking-widest">
                    Week {week.id} Assignment
                  </div>
                  <h3 className="text-white font-bold text-xl">{week.assignment.title}</h3>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-slate-700 text-sm leading-relaxed mb-5">
                {week.assignment.description}
              </p>

              <h4 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">
                ✅ Requirements
              </h4>
              <ul className="space-y-2 mb-5">
                {week.assignment.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              {week.assignment.bonusChallenge && (
                <div className="bg-linear-to-r from-yellow-100 to-amber-100 border border-yellow-300 rounded-xl p-4">
                  <div className="flex items-start gap-2">
                    <span className="text-xl">⭐</span>
                    <div>
                      <p className="font-bold text-amber-800 text-sm mb-1">Bonus Challenge</p>
                      <p className="text-amber-700 text-sm leading-relaxed">
                        {week.assignment.bonusChallenge}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeekOverview;
