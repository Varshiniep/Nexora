import { useState } from "react";
import MainLayout from "../layout/MainLayout";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    college: user?.college || "",
    degree: user?.degree || "",
    goal: user?.goal || "",
  });

  const saveProfile = () => {
    updateUser({
      ...user,
      ...form,
    });

    setEditing(false);
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Student Profile</h1>
      <p className="text-slate-500 mt-2 mb-8">
        View and update your academic and career details.
      </p>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center">
          <div className="w-28 h-28 rounded-full bg-blue-600 mx-auto flex items-center justify-center text-4xl font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "S"}
          </div>

          <h2 className="text-2xl font-bold mt-5">{user?.name || "Student"}</h2>
          <p className="text-slate-500 mt-2">{user?.email}</p>

          <button
            onClick={() => setEditing(true)}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold"
          >
            Edit Profile
          </button>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6">Profile Details</h2>

          {!editing ? (
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-slate-50 rounded-2xl p-5">
                <p className="text-slate-500">Name</p>
                <h3 className="text-xl font-bold mt-2">
                  {user?.name || "Not added"}
                </h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5">
                <p className="text-slate-500">Email</p>
                <h3 className="text-xl font-bold mt-2">
                  {user?.email || "Not added"}
                </h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5">
                <p className="text-slate-500">College</p>
                <h3 className="text-xl font-bold mt-2">
                  {user?.college || "Not added"}
                </h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5">
                <p className="text-slate-500">Degree</p>
                <h3 className="text-xl font-bold mt-2">
                  {user?.degree || "Not added"}
                </h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5 md:col-span-2">
                <p className="text-slate-500">Career Goal</p>
                <h3 className="text-xl font-bold mt-2">
                  {user?.goal || "Not added"}
                </h3>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Name"
                className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
              />

              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
              />

              <input
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
                placeholder="College"
                className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
              />

              <input
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                placeholder="Degree"
                className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
              />

              <input
                value={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
                placeholder="Career Goal"
                className="w-full px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 outline-none"
              />

              <div className="flex gap-4">
                <button
                  onClick={saveProfile}
                  className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold"
                >
                  Save Changes
                </button>

                <button
                  onClick={() => setEditing(false)}
                  className="border border-slate-200 px-6 py-3 rounded-2xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Profile;