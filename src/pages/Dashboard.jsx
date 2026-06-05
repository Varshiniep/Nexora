import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import { useAppData } from "../context/AppDataContext";

const Dashboard = () => {
  const { goals, setGoals, internships, tasks, skills } = useAppData();
  const [goalTitle, setGoalTitle] = useState("");

  const addGoal = () => {
    if (!goalTitle.trim()) return;
    setGoals([
      ...goals,
      { id: Date.now(), title: goalTitle, status: "In Progress" },
    ]);
    setGoalTitle("");
  };

  const careerScore = Math.round(
    (skills.reduce((sum, s) => sum + Number(s.level), 0) / skills.length +
      Math.min(internships.length * 10, 100) +
      Math.min(tasks.length * 12, 100)) /
      3
  );

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <p className="text-slate-500 mt-2">
          Track your goals, tasks, internships and skill progress.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-5 mb-8">
        {[
          ["Career Score", `${careerScore}%`],
          ["Goals", goals.length],
          ["Internships", internships.length],
          ["Tasks", tasks.length],
        ].map((item) => (
          <div key={item[0]} className="bg-white border border-slate-200 rounded-3xl p-6">
            <p className="text-slate-500">{item[0]}</p>
            <h2 className="text-4xl font-bold mt-3">{item[1]}</h2>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6">
          <h2 className="text-2xl font-bold mb-5">Add New Goal</h2>

          <div className="flex gap-3 mb-6">
            <input
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              placeholder="Example: Build portfolio website"
              className="flex-1 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
            />

            <button
              onClick={addGoal}
              className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold"
            >
              Add
            </button>
          </div>

          <div className="space-y-3">
            {goals.map((goal) => (
              <div key={goal.id} className="flex justify-between bg-slate-50 p-4 rounded-2xl">
                <p>{goal.title}</p>
                <span className="text-blue-600">{goal.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6">
          <h2 className="text-2xl font-bold mb-5">Skill Progress</h2>

          {skills.map((skill) => (
            <div key={skill.id} className="mb-5">
              <div className="flex justify-between mb-2">
                <p>{skill.name}</p>
                <p className="text-blue-600">{skill.level}%</p>
              </div>

              <div className="h-3 bg-slate-100 rounded-full">
                <div
                  className="h-3 bg-blue-600 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
