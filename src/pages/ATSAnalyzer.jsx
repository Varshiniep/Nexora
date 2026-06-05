import { useState } from "react";
import MainLayout from "../layout/MainLayout";

const ATSAnalyzer = () => {
  const [resumeText, setResumeText] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [score, setScore] = useState(null);
  const [matched, setMatched] = useState([]);
  const [missing, setMissing] = useState([]);

  const keywordBank = {
    frontend: ["html", "css", "javascript", "react", "tailwind", "git", "api", "responsive"],
    backend: ["node", "express", "mongodb", "sql", "api", "authentication", "server"],
    data: ["python", "sql", "excel", "statistics", "machine learning", "data analysis"],
    general: ["project", "internship", "communication", "leadership", "teamwork", "problem solving"],
  };

  const analyzeResume = () => {
    const text = resumeText.toLowerCase();
    const role = jobRole.toLowerCase();

    let keywords = [...keywordBank.general];

    if (role.includes("frontend")) keywords = [...keywords, ...keywordBank.frontend];
    if (role.includes("backend")) keywords = [...keywords, ...keywordBank.backend];
    if (role.includes("data")) keywords = [...keywords, ...keywordBank.data];

    if (!role) {
      keywords = [
        ...keywordBank.general,
        ...keywordBank.frontend,
        ...keywordBank.backend,
        ...keywordBank.data,
      ];
    }

    const uniqueKeywords = [...new Set(keywords)];

    const found = uniqueKeywords.filter((word) => text.includes(word));
    const notFound = uniqueKeywords.filter((word) => !text.includes(word));

    const finalScore = Math.round((found.length / uniqueKeywords.length) * 100);

    setScore(finalScore);
    setMatched(found);
    setMissing(notFound);
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">ATS Resume Analyzer</h1>
        <p className="text-slate-500 mt-2">
          Check how well your resume matches your target role.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6">
          <h2 className="text-2xl font-bold mb-5">Analyze Resume</h2>

          <input
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            placeholder="Target role, e.g. Frontend Developer Intern"
            className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none mb-5"
          />

          <textarea
            rows="14"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text here..."
            className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 outline-none mb-5"
          />

          <button
            onClick={analyzeResume}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold"
          >
            Analyze Resume
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6">
          <h2 className="text-2xl font-bold mb-5">ATS Result</h2>

          {score === null ? (
            <p className="text-slate-500">
              Paste your resume and click analyze to see your score.
            </p>
          ) : (
            <>
              <div className="w-44 h-44 rounded-full border-[16px] border-blue-600 flex items-center justify-center mx-auto mb-8">
                <div className="text-center">
                  <h3 className="text-5xl font-bold">{score}%</h3>
                  <p className="text-slate-500">ATS Match</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
                  <h3 className="font-bold text-green-700 mb-3">Matched Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {matched.map((word) => (
                      <span key={word} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        {word}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
                  <h3 className="font-bold text-red-700 mb-3">Missing Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {missing.map((word) => (
                      <span key={word} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <h3 className="font-bold mb-2">Suggestions</h3>
                <ul className="text-slate-600 space-y-2">
                  <li>Add missing role-specific keywords naturally.</li>
                  <li>Mention projects with measurable outcomes.</li>
                  <li>Include technical skills clearly in a dedicated section.</li>
                  <li>Use action verbs like built, designed, improved, optimized.</li>
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default ATSAnalyzer;