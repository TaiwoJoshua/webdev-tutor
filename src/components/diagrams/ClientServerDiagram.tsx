import React from "react";

const ClientServerDiagram: React.FC = () => {
  return (
    <div className="bg-linear-to-br from-slate-50 to-purple-50 rounded-2xl p-6 border border-purple-200 my-4">
      <h3 className="text-center font-bold text-slate-700 mb-6 text-sm uppercase tracking-widest">
        🔄 Client–Server Model
      </h3>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {/* Client */}
        <div className="flex flex-col items-center bg-blue-100 border-2 border-blue-400 rounded-2xl p-5 w-44 shadow-sm">
          <span className="text-5xl mb-2">💻</span>
          <span className="font-bold text-blue-800 text-base">CLIENT</span>
          <span className="text-xs text-blue-600 text-center mt-1 leading-tight">Your Browser</span>
          <div className="mt-3 bg-blue-200 rounded-lg p-2 w-full text-center">
            <p className="text-xs font-semibold text-blue-700">Runs:</p>
            <p className="text-xs text-blue-800">HTML · CSS · JS</p>
          </div>
        </div>

        {/* Arrows in the middle */}
        <div className="flex flex-col items-center gap-2 mx-2">
          <div className="flex items-center gap-2 bg-green-100 border border-green-300 rounded-full px-4 py-1">
            <span className="text-green-700 font-bold text-sm">→</span>
            <span className="text-xs font-semibold text-green-700">HTTP Request</span>
          </div>
          <div className="text-slate-400 text-xs font-bold tracking-widest">INTERNET</div>
          <div className="flex items-center gap-2 bg-orange-100 border border-orange-300 rounded-full px-4 py-1">
            <span className="text-xs font-semibold text-orange-700">HTTP Response</span>
            <span className="text-orange-700 font-bold text-sm">→</span>
          </div>
        </div>

        {/* Server */}
        <div className="flex flex-col items-center bg-green-100 border-2 border-green-400 rounded-2xl p-5 w-44 shadow-sm">
          <span className="text-5xl mb-2">🖥️</span>
          <span className="font-bold text-green-800 text-base">SERVER</span>
          <span className="text-xs text-green-600 text-center mt-1 leading-tight">Remote Computer</span>
          <div className="mt-3 bg-green-200 rounded-lg p-2 w-full text-center">
            <p className="text-xs font-semibold text-green-700">Runs:</p>
            <p className="text-xs text-green-800">Python · PHP · Node</p>
          </div>
        </div>
      </div>

      {/* Explanation row */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
          <p className="text-xs font-bold text-blue-700 mb-1">📱 Client Side</p>
          <p className="text-xs text-blue-600">What the USER sees and interacts with. Runs entirely in the browser on the user's device.</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-3">
          <p className="text-xs font-bold text-green-700 mb-1">⚙️ Server Side</p>
          <p className="text-xs text-green-600">The backend — handles data storage, authentication, business logic. User never sees this code.</p>
        </div>
      </div>
    </div>
  );
};

export default ClientServerDiagram;
