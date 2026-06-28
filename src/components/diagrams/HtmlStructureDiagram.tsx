import React from "react";

const HtmlStructureDiagram: React.FC = () => {
  return (
    <div className="bg-linear-to-br from-slate-50 to-indigo-50 rounded-2xl p-6 border border-indigo-200 my-4">
      <h3 className="text-center font-bold text-slate-700 mb-6 text-sm uppercase tracking-widest">
        🏗️ HTML Document Structure
      </h3>
      <div className="max-w-md mx-auto font-mono text-sm">
        {/* DOCTYPE */}
        <div className="mb-1">
          <div className="bg-gray-200 border border-gray-400 rounded px-3 py-1.5 text-gray-700 text-xs">
            <span className="text-pink-600 font-bold">&lt;!DOCTYPE html&gt;</span>
            <span className="ml-2 font-sans text-gray-500 italic text-xs">← Declaration (not a tag)</span>
          </div>
        </div>

        {/* html */}
        <div className="border-l-4 border-blue-400 ml-2 pl-2 mt-1">
          <div className="bg-blue-100 border border-blue-300 rounded px-3 py-1.5 text-blue-800 text-xs font-bold flex items-center gap-2">
            <span className="text-blue-600">&lt;html lang="en"&gt;</span>
            <span className="font-sans font-normal text-blue-500 italic">Root element</span>
          </div>

          {/* head */}
          <div className="border-l-4 border-purple-400 ml-4 pl-2 mt-1">
            <div className="bg-purple-100 border border-purple-300 rounded px-3 py-1.5 text-purple-800 text-xs font-bold flex items-center gap-2">
              <span className="text-purple-600">&lt;head&gt;</span>
              <span className="font-sans font-normal text-purple-500 italic">Metadata (invisible)</span>
            </div>

            <div className="ml-4 mt-1 space-y-1">
              {[
                { tag: '<meta charset="UTF-8">', desc: "Character encoding" },
                { tag: '<meta name="viewport">', desc: "Mobile-friendly" },
                { tag: "<title>Page Title</title>", desc: "Browser tab text" },
              ].map((item, i) => (
                <div key={i} className="bg-purple-50 border border-purple-200 rounded px-3 py-1 text-xs flex items-center gap-2">
                  <span className="text-purple-700 font-bold">{item.tag}</span>
                  <span className="font-sans text-purple-400 italic">← {item.desc}</span>
                </div>
              ))}
            </div>

            <div className="bg-purple-100 border border-purple-300 rounded px-3 py-1.5 mt-1 text-purple-600 text-xs font-bold">
              &lt;/head&gt;
            </div>
          </div>

          {/* body */}
          <div className="border-l-4 border-green-400 ml-4 pl-2 mt-2">
            <div className="bg-green-100 border border-green-300 rounded px-3 py-1.5 text-green-800 text-xs font-bold flex items-center gap-2">
              <span className="text-green-600">&lt;body&gt;</span>
              <span className="font-sans font-normal text-green-500 italic">Visible content</span>
            </div>

            <div className="ml-4 mt-1 space-y-1">
              {[
                { tag: "<h1>Main Heading</h1>", color: "orange" },
                { tag: "<p>Paragraph text...</p>", color: "orange" },
                { tag: "<p>More content here</p>", color: "orange" },
              ].map((item, i) => (
                <div key={i} className="bg-orange-50 border border-orange-200 rounded px-3 py-1 text-xs">
                  <span className="text-orange-700 font-bold">{item.tag}</span>
                </div>
              ))}
              <div className="bg-orange-50 border border-orange-200 rounded px-3 py-1 text-xs text-orange-400 italic font-sans">
                ...all visible content goes here...
              </div>
            </div>

            <div className="bg-green-100 border border-green-300 rounded px-3 py-1.5 mt-1 text-green-600 text-xs font-bold">
              &lt;/body&gt;
            </div>
          </div>

          <div className="bg-blue-100 border border-blue-300 rounded px-3 py-1.5 mt-1 text-blue-600 text-xs font-bold ml-4">
            &lt;/html&gt;
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap gap-2 justify-center">
        {[
          { color: "bg-blue-200 border-blue-400", label: "Root" },
          { color: "bg-purple-200 border-purple-400", label: "Head (invisible)" },
          { color: "bg-green-200 border-green-400", label: "Body (visible)" },
          { color: "bg-orange-200 border-orange-400", label: "Content Tags" },
        ].map((l, i) => (
          <div key={i} className={`flex items-center gap-1.5 text-xs border rounded-full px-3 py-1 ${l.color}`}>
            <span className="font-semibold">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HtmlStructureDiagram;
