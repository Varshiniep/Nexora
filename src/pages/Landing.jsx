import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <style>
        {`
          @keyframes floatImage {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-14px); }
          }
          .float-image {
            animation: floatImage 6s ease-in-out infinite;
          }
        `}
      </style>

      <nav className="flex justify-between items-center px-10 py-6">
        <Link to="/" className="flex items-center gap-3">
          <img src="/nexora-logo.png" alt="Nexora" className="w-10 h-10 rounded-xl" />
          <h1 className="text-3xl font-bold">Nexora</h1>
        </Link>

        <div className="hidden md:flex gap-8 text-slate-300">
          <a href="#features">Features</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#workflow">Workflow</a>
        </div>

        <Link to="/login" className="bg-white text-slate-950 px-6 py-3 rounded-xl font-semibold">
          Login
        </Link>
      </nav>

      <section className="grid lg:grid-cols-2 items-center min-h-[85vh] px-10 gap-12">
        <div>
          <p className="inline-block px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/20 text-blue-200 mb-8">
            Student Career Growth Platform
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Build a career-ready future with{" "}
            <span className="text-blue-400">Nexora.</span>
          </h1>

          <p className="text-slate-300 text-xl mt-6 max-w-xl leading-relaxed">
            Manage internships, projects, tasks, skills and career readiness in one clean professional dashboard.
          </p>

          <div className="flex gap-5 mt-10">
            <Link to="/login" className="bg-blue-600 px-8 py-4 rounded-2xl text-lg font-semibold">
              Get Started
            </Link>

            <a href="#features" className="border border-white/10 px-8 py-4 rounded-2xl text-lg">
              Explore Features
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-12 max-w-xl">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-2xl font-bold">10K+</h3>
              <p className="text-slate-400 text-sm">Students</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-2xl font-bold">2K+</h3>
              <p className="text-slate-400 text-sm">Projects</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-2xl font-bold">98%</h3>
              <p className="text-slate-400 text-sm">Growth</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="/hero-desk.png"
            alt="Nexora student workspace"
            className="float-image w-full max-w-3xl rounded-3xl shadow-2xl border border-white/10"
          />
        </div>
      </section>

      <section id="features" className="px-10 py-24">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-5">
          Everything students need to grow
        </h2>

        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-16">
          Nexora brings academics, career preparation and productivity into one focused workspace.
        </p>

        <div className="grid md:grid-cols-3 gap-7">
          {[
            ["Skill Tracking", "Track technical, communication and career skills."],
            ["Internship Pipeline", "Manage applications, interviews and offers."],
            ["Project Portfolio", "Organize academic and personal projects."],
            ["Task Planning", "Plan daily goals and deadlines."],
            ["Career Score", "Measure your career readiness."],
            ["Profile Builder", "Store achievements and resume details."],
          ].map((item, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-3">{item[0]}</h3>
              <p className="text-slate-400">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="dashboard" className="px-10 py-24">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-5">A dashboard built for career growth</h2>
            <p className="text-slate-400 text-lg">
              Track your career score, skills, internships, tasks and projects from one modern workspace.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-blue-500/20 rounded-2xl p-5">
              <p className="text-slate-300">Career Score</p>
              <h3 className="text-4xl font-bold">82%</h3>
            </div>
            <div className="bg-white/5 rounded-2xl p-5">
              <p className="mb-2">Internship Progress</p>
              <div className="h-3 bg-white/10 rounded-full">
                <div className="h-3 bg-blue-500 rounded-full w-[70%]"></div>
              </div>
            </div>
            <div className="bg-white/5 rounded-2xl p-5">
              <p className="mb-2">Skill Progress</p>
              <div className="h-3 bg-white/10 rounded-full">
                <div className="h-3 bg-purple-500 rounded-full w-[85%]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="workflow" className="px-10 py-24">
        <h2 className="text-4xl font-bold text-center mb-12">How Nexora works</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            ["01", "Create profile"],
            ["02", "Set goals"],
            ["03", "Track progress"],
            ["04", "Grow career-ready"],
          ].map((step) => (
            <div key={step[0]} className="bg-white/5 border border-white/10 rounded-3xl p-7">
              <p className="text-blue-400 font-bold mb-3">{step[0]}</p>
              <h3 className="text-xl font-bold">{step[1]}</h3>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-slate-500">
        © 2026 Nexora. Built for ambitious students.
      </footer>
    </div>
  );
};

export default Landing;