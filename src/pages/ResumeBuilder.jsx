import { useRef, useState } from "react";
import MainLayout from "../layout/MainLayout";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ResumeBuilder = () => {
  const resumeRef = useRef();

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    college: "",
    degree: "",
    skills: "",
    projects: "",
    experience: "",
    summary: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const downloadPDF = async () => {
    const element = resumeRef.current;

    const canvas = await html2canvas(element, {
      scale: 2,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const width = 210;
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, width, height);

    pdf.save("Nexora_Resume.pdf");
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Resume Builder
        </h1>

        <p className="text-slate-500 mt-2">
          Build a professional resume and export it as PDF.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* FORM */}

        <div className="bg-white border border-slate-200 rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-6">
            Resume Information
          </h2>

          <div className="space-y-4">

            <input
              name="name"
              placeholder="Full Name"
              value={data.name}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <input
              name="email"
              placeholder="Email"
              value={data.email}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <input
              name="phone"
              placeholder="Phone"
              value={data.phone}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <input
              name="linkedin"
              placeholder="LinkedIn URL"
              value={data.linkedin}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <input
              name="college"
              placeholder="College"
              value={data.college}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <input
              name="degree"
              placeholder="Degree"
              value={data.degree}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <textarea
              rows="4"
              name="summary"
              placeholder="Professional Summary"
              value={data.summary}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <textarea
              rows="4"
              name="skills"
              placeholder="Skills (comma separated)"
              value={data.skills}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <textarea
              rows="5"
              name="projects"
              placeholder="Projects"
              value={data.projects}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <textarea
              rows="5"
              name="experience"
              placeholder="Experience"
              value={data.experience}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl border border-slate-200"
            />

            <button
              onClick={downloadPDF}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold"
            >
              Download Resume PDF
            </button>

          </div>
        </div>

        {/* PREVIEW */}

        <div
          ref={resumeRef}
          className="bg-white border border-slate-200 rounded-3xl p-8"
        >
          <h1 className="text-4xl font-bold">
            {data.name || "Your Name"}
          </h1>

          <p className="mt-2 text-slate-600">
            {data.email}
          </p>

          <p className="text-slate-600">
            {data.phone}
          </p>

          <p className="text-blue-600">
            {data.linkedin}
          </p>

          <hr className="my-6" />

          <h2 className="text-xl font-bold mb-2">
            Professional Summary
          </h2>

          <p className="mb-6">
            {data.summary}
          </p>

          <h2 className="text-xl font-bold mb-2">
            Education
          </h2>

          <p>
            {data.degree}
          </p>

          <p className="mb-6">
            {data.college}
          </p>

          <h2 className="text-xl font-bold mb-2">
            Skills
          </h2>

          <p className="mb-6">
            {data.skills}
          </p>

          <h2 className="text-xl font-bold mb-2">
            Projects
          </h2>

          <p className="mb-6 whitespace-pre-wrap">
            {data.projects}
          </p>

          <h2 className="text-xl font-bold mb-2">
            Experience
          </h2>

          <p className="whitespace-pre-wrap">
            {data.experience}
          </p>

        </div>
      </div>
    </MainLayout>
  );
};

export default ResumeBuilder;