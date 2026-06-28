import React, { useState } from "react";
import type { QuizData } from "../data/courseData";

interface Props {
  quiz: QuizData;
}

const QuizBlock: React.FC<Props> = ({ quiz }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (index: number) => {
    if (revealed) return;
    setSelected(index);
  };

  const handleCheck = () => {
    if (selected !== null) setRevealed(true);
  };

  const handleReset = () => {
    setSelected(null);
    setRevealed(false);
  };

  const isCorrect = selected === quiz.answer;

  return (
    <div className="rounded-2xl border-2 border-indigo-200 bg-linear-to-br from-indigo-50 to-purple-50 p-5 my-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🧠</span>
        <span className="font-bold text-indigo-800 text-sm uppercase tracking-wide">Quick Check</span>
      </div>

      <p className="text-slate-800 font-semibold mb-4 text-base leading-relaxed">{quiz.question}</p>

      <div className="space-y-2">
        {quiz.options.map((option, index) => {
          let className =
            "w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ";

          if (!revealed) {
            if (selected === index) {
              className += "border-indigo-500 bg-indigo-100 text-indigo-800";
            } else {
              className += "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-slate-700";
            }
          } else {
            if (index === quiz.answer) {
              className += "border-green-500 bg-green-100 text-green-800";
            } else if (selected === index && index !== quiz.answer) {
              className += "border-red-400 bg-red-100 text-red-700";
            } else {
              className += "border-slate-200 bg-white text-slate-500";
            }
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => handleSelect(index)}
            >
              <span className="mr-2 font-bold text-slate-500">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
              {revealed && index === quiz.answer && (
                <span className="ml-2">✅</span>
              )}
              {revealed && selected === index && index !== quiz.answer && (
                <span className="ml-2">❌</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex gap-2">
        {!revealed ? (
          <button
            onClick={handleCheck}
            disabled={selected === null}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
              selected !== null
                ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-5 py-2 rounded-xl text-sm font-bold bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
          >
            Try Again
          </button>
        )}
      </div>

      {revealed && (
        <div
          className={`mt-4 p-4 rounded-xl border text-sm leading-relaxed ${
            isCorrect
              ? "bg-green-50 border-green-300 text-green-800"
              : "bg-orange-50 border-orange-300 text-orange-800"
          }`}
        >
          <span className="font-bold">{isCorrect ? "🎉 Correct! " : "📚 Not quite — "}</span>
          {quiz.explanation}
        </div>
      )}
    </div>
  );
};

export default QuizBlock;
