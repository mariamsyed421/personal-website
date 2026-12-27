import { FaGithub } from "react-icons/fa";
import { SiDevpost } from "react-icons/si";
import Carousel from "../components/Carousel";

const projects = [
  {
    name: "Socratic",
    tech: ["React", "Next.js", "Tailwind", "LangChain", "Pinecone", "Node.js", "PostgreSQL"],
    points: [
      "Developed **Socratic**, an AI tutoring web app personalized to each student’s course materials, on a team of 4",
      "Led **UI/UX and frontend development**, building chat, quiz, and progress interfaces in React, Next.js, and Tailwind",
    ],
    images: [
      "/projects/socratic-1.jpg",
      "/projects/socratic-2.jpg",
      "/projects/socratic-3.jpg",
      "/projects/socratic-4.jpg",
      "/projects/socratic-5.jpg",
      "/projects/socratic-6.jpg",
    ],
    github: "https://github.com/acm-projects/Socratic",
    devpost: "",
  },
  {
    name: "Memorabilia (WEHack 2026)",
    tech: ["Python", "React", "Next.js", "FastAPI", "Supabase/pgvector", "OpenAI API"],
    points: [
      "Built a **multi-agent AI system** connecting immigrant oral histories into a searchable archive",
      "Vectorized **100+ immigrant oral histories across 44 countries** using OpenAI embeddings for semantic search",
    ],
    images: [
      "/projects/memorabilia-1.jpg",
      "/projects/memorabilia-2.jpg",
      "/projects/memorabilia-3.jpg",
      "/projects/memorabilia-4.jpg",
      "/projects/memorabilia-5.jpg",
      "/projects/memorabilia-6.jpg",
    ],
    github: "https://github.com/mahashanawaz/memorabilia",
    devpost: "",
  },
  {
    name: "Adaptive Python Tutor Environment",
    tech: ["Next.js", "FastAPI", "Firebase", "Gemini API", "Pyodide"],
    points: [
      "Built a **web-based Python tutor** with real-time execution feedback and in-browser error diagnostics",
      "Designed a **hybrid grading pipeline** combining exact-match and LLM-based scoring across a **60-question bank**",
    ],
    images: [
      "/projects/python-tutor-2.jpg",
      "/projects/python-tutor-3.jpg",
      "/projects/python-tutor-1.jpg",
    ],
    github: "https://github.com/mariamsyed421/python-learning",
    devpost: "",
  },
  {
    name: "Doorstep",
    tech: ["TypeScript", "React", "Supabase", "Photon API", "NVIDIA Nemotron"],
    points: [
      "Built a **full-stack outreach platform** helping responders prioritize and contact at-risk residents after disasters",
      "Used **NVIDIA's Nemotron** to interpret resident replies, including non-English messages, and **flag urgent requests**",
    ],
    images: [
      "/projects/doorstep-2.jpg",
      "/projects/doorstep-3.jpg",
      "/projects/doorstep-4.jpg",
      "/projects/doorstep-5.jpg",
      "/projects/doorstep-1.jpg",
    ],
    github: "https://github.com/mariamsyed421/Doorstep",
    devpost: "",
  },
  {
    name: "OAK Lab Tutor Engine",
    tech: ["JavaScript", "HTML/CSS", "Qualtrics JavaScript API"],
    points: [
      "Built a **subject-adaptable JavaScript tutor engine** with built-in feedback, configured through a JSON schema",
      "Designed for **zero-code adoption**, letting researchers deploy custom question banks by editing one config",
    ],
    images: [
      "/projects/oak-4.jpg",
      "/projects/oak-2.jpg",
      "/projects/oak-3.jpg",
      "/projects/oak-1.jpg",
    ],
    github: "https://github.com/mariamsyed421/qualtrics-tutor-template",
    devpost: "",
  },
];

const pill =
  "flex items-center gap-2 bg-white border-2 border-[#f5b3c3] text-[#e0688a] font-medium rounded-full px-4 py-1.5 shadow-[3px_3px_0_0_#f5b3c3] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#f5b3c3] transition-all";

function withBold(text) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-700">{part}</strong> : part
  );
}

export default function Projects() {
  return (
    <main className="w-full max-w-4xl mx-auto px-6 py-16">

      <h1 className="text-3xl font-semibold">Projects</h1>

      <div className="mt-10 flex flex-col gap-8">
        {projects.map((project) => (
          <div
            key={project.name}
            className="bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
          >
            <Carousel images={project.images} name={project.name} />

            <div className="p-2 pt-5">
              <h2 className="text-lg font-medium">{project.name}</h2>

              <p className="mt-1 text-sm text-gray-600">
                {project.tech.join(" · ")}
              </p>

              <ul className="mt-4 list-disc pl-5 text-sm text-gray-500 leading-relaxed space-y-1">
                {project.points.map((point) => (
                  <li key={point}>{withBold(point)}</li>
                ))}
              </ul>

              {(project.github || project.devpost) && (
                <div className="mt-5 flex gap-3 text-sm">
                  {project.github && (
                    <a href={project.github} target="_blank" className={pill}>
                      <FaGithub size={16} /> GitHub Repo
                    </a>
                  )}
                  {project.devpost && (
                    <a href={project.devpost} target="_blank" className={pill}>
                      <SiDevpost size={16} /> Devpost
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}