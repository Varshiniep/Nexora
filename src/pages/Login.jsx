import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login, googleLogin } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-xl">
        <Link to="/" className="flex flex-col items-center mb-8">
          <img src="/nexora-logo.png" alt="Nexora" className="w-16 h-16 rounded-2xl mb-3" />
          <h1 className="text-4xl font-bold text-slate-900">Nexora</h1>
        </Link>

        <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome back</h2>
        <p className="text-slate-500 mb-6">Sign in to continue.</p>

        {error && <div className="mb-5 bg-red-50 text-red-600 border border-red-200 px-4 py-3 rounded-2xl">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            required
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200"
          />

          <input
            type="password"
            required
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200"
          />

          <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold">
            Sign in
          </button>
        </form>

        <button onClick={handleGoogleLogin} className="w-full mt-5 border border-slate-200 py-4 rounded-2xl text-slate-700">
          Continue with Google
        </button>

        <p className="text-center text-slate-500 mt-6">
          New to Nexora? <Link to="/register" className="text-blue-600 font-semibold">Create account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;