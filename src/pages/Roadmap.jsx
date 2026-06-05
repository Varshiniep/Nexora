import { useState } from "react";
import MainLayout from "../layout/MainLayout";

const roadmapData = {
  frontend: ["HTML, CSS, JavaScript", "React + Tailwind", "API integration", "Portfolio projects", "Internship applications"],
  backend: ["JavaScript basics", "Node.js + Express", "MongoDB / SQL", "Authentication", "Backend projects"],
  data: ["Python basics", "Statistics + Excel", "SQL", "Machine Learning basics", "Data projects"],
};

const Roadmap = () => {
  const [role, setRole] = useState("frontend");

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Career Roadmap Generator</h1>
      <p className="text-slate-500 mt-2 mb-8">Choose a career path and follow a clear roadmap.</p>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="mb-8 px-5 py-4 rounded-2xl border border-slate-200 bg-white"
      >
        <option value="frontend">Frontend Developer</option>
        <option value="backend">Backend Developer</option>
        <option value="data">Data Analyst</option>
      </select>

      <div className="grid md:grid-cols-5 gap-5">
        {roadmapData[role].map((step, index) => (
          <div key={index} className="bg-white border border-slate-200 rounded-3xl p-6">
            <p className="text-blue-600 font-bold mb-3">Step {index + 1}</p>
            <h3 className="font-bold text-xl">{step}</h3>
          </div>
        ))}
      </div>
    </MainLayout>
  );
};

export default Roadmap;