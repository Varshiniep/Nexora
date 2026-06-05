import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import { useAppData } from "../context/AppDataContext";

const Skills = () => {
  const { skills, setSkills } = useAppData();

  const [form, setForm] = useState({
    name: "",
    level: 50,
  });

  const addSkill = (e) => {
    e.preventDefault();

    setSkills([
      ...skills,
      {
        id: Date.now(),
        name: form.name,
        level: Number(form.level),
      },
    ]);

    setForm({ name: "", level: 50 });
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Skills Tracker</h1>
      <p className="text-slate-500 mt-2 mb-8">
        Add skills and track your progress.
      </p>

      <form
        onSubmit={addSkill}
        className="bg-white border border-slate-200 rounded-3xl p-6 grid md:grid-cols-3 gap-4 mb-8"
      >
        <input
          required
          placeholder="Skill name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
        />

        <input
          type="number"
          min="0"
          max="100"
          value={form.level}
          onChange={(e) => setForm({ ...form, level: e.target.value })}
          className="px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
        />

        <button className="bg-blue-600 text-white rounded-2xl font-semibold">
          Add Skill
        </button>
      </form>

      <div className="bg-white border border-slate-200 rounded-3xl p-6">
        {skills.map((skill) => (
          <div key={skill.id} className="mb-7">
            <div className="flex justify-between mb-2">
              <p className="font-semibold">{skill.name}</p>
              <div className="flex gap-4">
                <p className="text-blue-600">{skill.level}%</p>
                <button
                  onClick={() => deleteSkill(skill.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </div>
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
    </MainLayout>
  );
};

export default Skills;