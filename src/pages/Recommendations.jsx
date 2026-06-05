import MainLayout from "../layout/MainLayout";

const jobs = [
  { company: "Google", role: "Frontend Intern", skills: "React, JavaScript", deadline: "Mar 10" },
  { company: "Microsoft", role: "Software Intern", skills: "DSA, Java", deadline: "Mar 15" },
  { company: "Zoho", role: "Web Developer Intern", skills: "HTML, CSS, JS", deadline: "Mar 20" },
  { company: "Amazon", role: "Cloud Intern", skills: "AWS, Backend", deadline: "Mar 25" },
];

const Recommendations = () => {
  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Internship Recommendations</h1>
      <p className="text-slate-500 mt-2 mb-8">Explore suitable internships based on student career goals.</p>

      <div className="grid md:grid-cols-2 gap-6">
        {jobs.map((job, index) => (
          <div key={index} className="bg-white border border-slate-200 rounded-3xl p-6">
            <h2 className="text-2xl font-bold">{job.role}</h2>
            <p className="text-slate-500 mt-1">{job.company}</p>
            <p className="mt-5">Required Skills: <span className="text-blue-600">{job.skills}</span></p>
            <p className="text-slate-500 mt-2">Deadline: {job.deadline}</p>
            <button className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-2xl">
              Save Opportunity
            </button>
          </div>
        ))}
      </div>
    </MainLayout>
  );
};

export default Recommendations;