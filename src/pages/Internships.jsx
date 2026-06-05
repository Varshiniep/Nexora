import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import { useAppData } from "../context/AppDataContext";

const Internships = () => {
  const { internships, setInternships } = useAppData();

  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    deadline: "",
    mode: "Remote",
  });

  const addInternship = (e) => {
    e.preventDefault();
    setInternships([
      ...internships,
      { id: Date.now(), ...form, applied: new Date().toLocaleDateString() },
    ]);
    setForm({ company: "", role: "", status: "Applied", deadline: "", mode: "Remote" });
  };

  const deleteInternship = (id) => {
    setInternships(internships.filter((item) => item.id !== id));
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Internship Tracker</h1>
      <p className="text-slate-500 mt-2 mb-8">
        Add and manage internship applications.
      </p>

      <form
        onSubmit={addInternship}
        className="bg-white border border-slate-200 rounded-3xl p-6 grid md:grid-cols-5 gap-4 mb-8"
      >
        <input
          required
          placeholder="Company"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200"
        />
        <input
          required
          placeholder="Role"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200"
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200"
        >
          <option>Applied</option>
          <option>In Review</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <input
          type="date"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200"
        />
        <button className="bg-blue-600 text-white rounded-2xl font-semibold">
          Add
        </button>
      </form>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 overflow-x-auto">
        <table className="w-full text-left min-w-[750px]">
          <thead>
            <tr className="text-slate-500 border-b">
              <th className="pb-4">Company</th>
              <th className="pb-4">Role</th>
              <th className="pb-4">Status</th>
              <th className="pb-4">Deadline</th>
              <th className="pb-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {internships.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-4 font-semibold">{item.company}</td>
                <td className="py-4">{item.role}</td>
                <td className="py-4 text-blue-600">{item.status}</td>
                <td className="py-4">{item.deadline || "Not set"}</td>
                <td className="py-4">
                  <button
                    onClick={() => deleteInternship(item.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
};

export default Internships;