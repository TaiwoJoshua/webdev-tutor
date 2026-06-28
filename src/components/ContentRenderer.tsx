import React from "react";
import type { ContentBlock } from "../data/courseData";
import CodeBlock from "./CodeBlock";
import QuizBlock from "./QuizBlock";
import BrowserFlowDiagram from "./diagrams/BrowserFlowDiagram";
import ClientServerDiagram from "./diagrams/ClientServerDiagram";
import HtmlStructureDiagram from "./diagrams/HtmlStructureDiagram";
import TagAnatomyDiagram from "./diagrams/TagAnatomyDiagram";

interface Props {
  blocks: ContentBlock[];
}

const ContentRenderer: React.FC<Props> = ({ blocks }) => {
  return (
    <div className="space-y-1">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={index}
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-6 mb-3 leading-tight"
              >
                {block.text}
              </h2>
            );

          case "subheading":
            return (
              <h3
                key={index}
                className="text-xl font-bold text-slate-800 mt-6 mb-2 pb-2 border-b border-slate-200"
              >
                {block.text}
              </h3>
            );

          case "paragraph":
            return (
              <p key={index} className="text-slate-700 leading-relaxed text-base">
                {block.text}
              </p>
            );

          case "list":
            return (
              <ul key={index} className="space-y-2 my-2">
                {block.items?.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 text-sm leading-relaxed">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-indigo-400 shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );

          case "tip":
            return (
              <div
                key={index}
                className="my-3 bg-emerald-50 border-l-4 border-emerald-400 rounded-r-xl p-4"
              >
                <p className="text-emerald-800 text-sm leading-relaxed">{block.text}</p>
              </div>
            );

          case "warning":
            return (
              <div
                key={index}
                className="my-3 bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-4"
              >
                <p className="text-amber-800 text-sm leading-relaxed">{block.text}</p>
              </div>
            );

          case "info":
            return (
              <div
                key={index}
                className="my-3 bg-blue-50 border-l-4 border-blue-400 rounded-r-xl p-4"
              >
                <p className="text-blue-800 text-sm leading-relaxed">{block.text}</p>
              </div>
            );

          case "analogy":
            return (
              <div
                key={index}
                className="my-3 bg-purple-50 border-l-4 border-purple-400 rounded-r-xl p-4"
              >
                <p className="text-purple-800 text-sm leading-relaxed italic">{block.text}</p>
              </div>
            );

          case "code":
            return block.code ? <CodeBlock key={index} code={block.code} /> : null;

          case "diagram":
            if (!block.diagram) return null;
            switch (block.diagram.type) {
              case "browser-flow":
                return <BrowserFlowDiagram key={index} />;
              case "client-server":
                return <ClientServerDiagram key={index} />;
              case "html-structure":
                return <HtmlStructureDiagram key={index} />;
              case "tag-anatomy":
                return <TagAnatomyDiagram key={index} />;
              default:
                return null;
            }

          case "quiz":
            return block.quiz ? <QuizBlock key={index} quiz={block.quiz} /> : null;

          default:
            return null;
        }
      })}
    </div>
  );
};

export default ContentRenderer;
