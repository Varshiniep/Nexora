import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    degree: "",
    goal: "",
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await register(form);
      setSuccess("Account created. Verification email sent. Verify your email, then login.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-8 shadow-xl">
        <Link to="/" className="flex flex-col items-center mb-8">
          <img src="/nexora-logo.png" alt="Nexora" className="w-16 h-16 rounded-2xl mb-3" />
          <h1 className="text-4xl font-bold text-slate-900">Nexora</h1>
        </Link>

        <h2 className="text-2xl font-bold text-slate-900 mb-2">Create account</h2>
        <p className="text-slate-500 mb-6">Register with email verification.</p>

        {success && <div className="mb-5 bg-green-50 text-green-700 border border-green-200 px-4 py-3 rounded-2xl">{success}</div>}
        {error && <div className="mb-5 bg-red-50 text-red-600 border border-red-200 px-4 py-3 rounded-2xl">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-4">
          {[
            ["name", "Full name"],
            ["email", "Email"],
            ["password", "Password"],
            ["college", "College"],
            ["degree", "Degree"],
            ["goal", "Career goal"],
          ].map(([key, label]) => (
            <input
              key={key}
              type={key === "email" ? "email" : key === "password" ? "password" : "text"}
              required={["name", "email", "password"].includes(key)}
              placeholder={label}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200"
            />
          ))}

          <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold">
            Create Account
          </button>
        </form>

        <p className="text-center text-slate-500 mt-6">
          Already have an account? <Link to="/login" className="text-blue-600 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;