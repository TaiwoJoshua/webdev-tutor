import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { CodeExample } from "../data/courseData";

interface Props {
  code: CodeExample;
}

const CodeBlock: React.FC<Props> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="my-4 rounded-2xl overflow-hidden border border-slate-700 shadow-lg">
      {/* Title bar */}
      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-2 text-slate-400 text-xs font-mono">
            {code.caption || code.language.toUpperCase()}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1 bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded-md"
        >
          {copied ? "✅ Copied!" : "📋 Copy"}
        </button>
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={code.language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          fontSize: "0.8rem",
          lineHeight: "1.6",
          padding: "1.25rem",
          background: "#1e1e2e",
        }}
        showLineNumbers={true}
        lineNumberStyle={{ color: "#555", minWidth: "2.5em" }}
      >
        {code.code}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;
