import React from "react";

const steps = [
  { icon: "💻", label: "You type\na URL", color: "bg-blue-100 border-blue-400 text-blue-800" },
  { icon: "🔍", label: "DNS Lookup\n(Domain → IP)", color: "bg-purple-100 border-purple-400 text-purple-800" },
  { icon: "🔗", label: "TCP\nConnection", color: "bg-yellow-100 border-yellow-400 text-yellow-800" },
  { icon: "📤", label: "HTTP\nRequest Sent", color: "bg-orange-100 border-orange-400 text-orange-800" },
  { icon: "🖥️", label: "Server\nResponds", color: "bg-green-100 border-green-400 text-green-800" },
  { icon: "🎨", label: "Browser\nRenders Page", color: "bg-pink-100 border-pink-400 text-pink-800" },
];

const BrowserFlowDiagram: React.FC = () => {
  return (
    <div className="bg-linear-to-br from-slate-50 to-blue-50 rounded-2xl p-6 border border-blue-200 my-4">
      <h3 className="text-center font-bold text-slate-700 mb-6 text-sm uppercase tracking-widest">
        🌐 The Browser Request Flow
      </h3>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center">
              <div
                className={`w-20 h-20 rounded-xl border-2 flex flex-col items-center justify-center text-center shadow-sm ${step.color}`}
              >
                <span className="text-2xl mb-1">{step.icon}</span>
                <span className="text-xs font-semibold leading-tight px-1">
                  {step.label.split("\n").map((l, i) => (
                    <span key={i} className="block">{l}</span>
                  ))}
                </span>
              </div>
              <span className="mt-1 text-xs text-slate-500 font-medium">Step {index + 1}</span>
            </div>
            {index < steps.length - 1 && (
              <div className="text-blue-400 text-2xl font-bold mx-1 mb-5">→</div>
            )}
          </React.Fragment>
        ))}
      </div>
      <p className="text-center text-xs text-slate-500 mt-4 italic">
        All of this happens in milliseconds every time you visit a website!
      </p>
    </div>
  );
};

export default BrowserFlowDiagram;
