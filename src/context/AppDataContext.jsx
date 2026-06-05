import { createContext, useContext, useEffect, useState } from "react";

const AppDataContext = createContext();

const defaultGoals = [
  { id: 1, title: "Complete portfolio website", status: "In Progress" },
];

const defaultInternships = [
  { id: 1, company: "Google", role: "Software Intern", status: "Applied", deadline: "2026-03-01" },
];

const defaultTasks = [
  { id: 1, title: "Update resume", priority: "High", status: "Pending", due: "Today" },
];

const defaultSkills = [
  { id: 1, name: "React", level: 80 },
  { id: 2, name: "JavaScript", level: 75 },
  { id: 3, name: "Communication", level: 85 },
];

export const AppDataProvider = ({ children }) => {
  const [goals, setGoals] = useState(defaultGoals);
  const [internships, setInternships] = useState(defaultInternships);
  const [tasks, setTasks] = useState(defaultTasks);
  const [skills, setSkills] = useState(defaultSkills);

  useEffect(() => {
    setGoals(JSON.parse(localStorage.getItem("goals")) || defaultGoals);
    setInternships(JSON.parse(localStorage.getItem("internships")) || defaultInternships);
    setTasks(JSON.parse(localStorage.getItem("tasks")) || defaultTasks);
    setSkills(JSON.parse(localStorage.getItem("skills")) || defaultSkills);
  }, []);

  useEffect(() => localStorage.setItem("goals", JSON.stringify(goals)), [goals]);
  useEffect(() => localStorage.setItem("internships", JSON.stringify(internships)), [internships]);
  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("skills", JSON.stringify(skills)), [skills]);

  return (
    <AppDataContext.Provider
      value={{
        goals,
        setGoals,
        internships,
        setInternships,
        tasks,
        setTasks,
        skills,
        setSkills,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);