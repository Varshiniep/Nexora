import { useState } from "react";
import MainLayout from "../layout/MainLayout";

const questions = [
  "Tell me about yourself.",
  "Explain a project you built.",
  "What are your strengths and weaknesses?",
  "Why should we hire you?",
  "Explain React components.",
  "What is the difference between let, var and const?",
];

const InterviewPrep = () => {
  const [completed, setCompleted] = useState([]);

  const toggle = (q) => {
    setCompleted(
      completed.includes(q)
        ? completed.filter((item) => item !== q)
        : [...completed, q]
    );
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Interview Preparation</h1>
      <p className="text-slate-500 mt-2 mb-8">Practice common technical and HR questions.</p>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6">
          <p className="text-slate-500">Questions Completed</p>
          <h2 className="text-5xl font-bold mt-3">{completed.length}</h2>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-6">
          <p className="text-slate-500">Total Questions</p>
          <h2 className="text-5xl font-bold mt-3">{questions.length}</h2>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-6">
          <p className="text-slate-500">Progress</p>
          <h2 className="text-5xl font-bold mt-3">{Math.round((completed.length / questions.length) * 100)}%</h2>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6">
        {questions.map((q) => (
          <div key={q} className="flex justify-between items-center border-b py-4">
            <p className="font-medium">{q}</p>
            <button
              onClick={() => toggle(q)}
              className={`px-5 py-2 rounded-xl ${
                completed.includes(q)
                  ? "bg-green-600 text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {completed.includes(q) ? "Done" : "Mark Done"}
            </button>
          </div>
        ))}
      </div>
    </MainLayout>
  );
};

export default InterviewPrep;