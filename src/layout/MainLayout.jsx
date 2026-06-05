import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const links = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Internships", path: "/internships" },
  { name: "Tasks", path: "/tasks" },
  { name: "Skills", path: "/skills" },
  { name: "Resume Builder", path: "/resume" },
  { name: "ATS Analyzer", path: "/ats" },
  { name: "Roadmap", path: "/roadmap" },
  { name: "Recommendations", path: "/recommendations" },
  { name: "Interview Prep", path: "/interview" },
  { name: "Profile", path: "/profile" },
];

const MainLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className={`min-h-screen flex ${dark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
      <aside className={`w-72 border-r p-6 hidden md:flex flex-col ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
        <Link to="/" className="flex items-center gap-3 mb-8">
          <img src="/nexora-logo.png" alt="Nexora" className="w-10 h-10 rounded-xl" />
          <h1 className="text-3xl font-bold">Nexora</h1>
        </Link>

        <nav className="space-y-2 overflow-y-auto">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-5 py-3 rounded-2xl ${
                location.pathname === link.path
                  ? "bg-blue-600 text-white"
                  : dark
                  ? "text-slate-300 hover:bg-slate-800"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className={`mt-auto border rounded-3xl p-5 ${dark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
          <p className="text-sm opacity-70">Signed in as</p>
          <h3 className="font-bold mt-1">{user?.name || "Student"}</h3>
          <p className="text-sm opacity-70 truncate">{user?.email}</p>

          <button onClick={toggleTheme} className="mt-4 w-full border py-3 rounded-2xl">
            {dark ? "Light Mode" : "Dark Mode"}
          </button>

          <button onClick={handleLogout} className="mt-3 w-full bg-slate-900 text-white py-3 rounded-2xl">
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8 overflow-x-hidden">{children}</main>
    </div>
  );
};

export default MainLayout;