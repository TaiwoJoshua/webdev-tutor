import React from "react";

const TagAnatomyDiagram: React.FC = () => {
  return (
    <div className="bg-linear-to-br from-slate-50 to-amber-50 rounded-2xl p-6 border border-amber-200 my-4">
      <h3 className="text-center font-bold text-slate-700 mb-6 text-sm uppercase tracking-widest">
        🔬 Anatomy of an HTML Tag
      </h3>

      {/* Main illustration */}
      <div className="relative flex items-center justify-center gap-0 flex-wrap font-mono text-base sm:text-xl font-bold mb-10">
        {/* Opening tag */}
        <div className="relative">
          <div className="bg-blue-500 text-white px-3 py-3 rounded-l-lg">&lt;p&gt;</div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="flex flex-col items-center">
              <div className="w-px h-4 bg-blue-400"></div>
              <span className="text-xs font-sans font-semibold text-blue-600 bg-blue-100 border border-blue-300 rounded px-2 py-0.5">Opening Tag</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative">
          <div className="bg-green-500 text-white px-4 py-3">Hello, World!</div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="flex flex-col items-center">
              <div className="w-px h-4 bg-green-400"></div>
              <span className="text-xs font-sans font-semibold text-green-600 bg-green-100 border border-green-300 rounded px-2 py-0.5">Content</span>
            </div>
          </div>
        </div>

        {/* Closing tag */}
        <div className="relative">
          <div className="bg-red-500 text-white px-3 py-3 rounded-r-lg">&lt;/p&gt;</div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="flex flex-col items-center">
              <div className="w-px h-4 bg-red-400"></div>
              <span className="text-xs font-sans font-semibold text-red-600 bg-red-100 border border-red-300 rounded px-2 py-0.5">Closing Tag</span>
            </div>
          </div>
        </div>
      </div>

      {/* Extra spacing for labels */}
      <div className="mt-8"></div>

      {/* Key points */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
        <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-3 text-center">
          <div className="font-mono font-bold text-blue-700 text-sm mb-1">&lt;tagname&gt;</div>
          <p className="text-xs text-blue-600">Opening tag — where the element begins. Uses angle brackets.</p>
        </div>
        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-3 text-center">
          <div className="font-mono font-bold text-green-700 text-sm mb-1">Content</div>
          <p className="text-xs text-green-600">The text or nested elements inside the tag.</p>
        </div>
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-3 text-center">
          <div className="font-mono font-bold text-red-700 text-sm mb-1">&lt;/tagname&gt;</div>
          <p className="text-xs text-red-600">Closing tag — note the forward slash (/) before the name.</p>
        </div>
      </div>

      {/* Self-closing note */}
      <div className="mt-4 bg-amber-50 border border-amber-300 rounded-xl p-3">
        <p className="text-xs font-semibold text-amber-700 mb-1">⚡ Self-Closing Tags (no closing tag needed):</p>
        <div className="flex flex-wrap gap-2">
          {["<br>", "<img>", "<input>", "<hr>", "<meta>", "<link>"].map((tag) => (
            <span key={tag} className="font-mono text-xs bg-amber-200 text-amber-800 rounded px-2 py-0.5 font-bold">{tag}</span>
          ))}
        </div>
        <p className="text-xs text-amber-600 mt-1">These tags represent elements that don't wrap around content.</p>
      </div>
    </div>
  );
};

export default TagAnatomyDiagram;
