import { FaGithub } from "react-icons/fa";
import { SiDevpost } from "react-icons/si";
import Carousel from "../components/Carousel";

const projects = [
  {
    name: "Socratic",
    tech: ["React", "Next.js", "Tailwind", "LangChain", "Pinecone", "Node.js", "Express", "PostgreSQL", "Gemini API", "AWS EC2", "AWS S3"],
    points: [
      "A **personalized AI tutoring app** that answers questions and generates quizzes from each student’s course materials using a RAG pipeline",
      "Led **UI/UX and frontend development**, designing and building the chat, quiz, and dashboard interfaces",
    ],
    team: ["Snigdha Yellapu", "Amjad Khazem", "Aakash Bhagavathi"],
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
    name: "Memorabilia",
    tech: ["Python", "React", "Next.js", "FastAPI", "Supabase/pgvector", "OpenAI API"],
    points: [
      "An interactive AI archive where people can **explore immigrant oral histories** by community and era",
      "Includes oral histories across 40+ countries, with embeddings for semantic search",
      "Uses an agentic workflow to tag and embed new stories, search the archive, and write summaries",
    ],
    team: ["Maha Syeda", "Tejasvi Annamaraju", "Megan Tran"],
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
    tech: ["React", "Next.js", "Tailwind", "FastAPI", "Firebase", "Gemini API", "Pyodide"],
    points: [
      "An online tutoring platform where students write and run Python code with **adaptive LLM feedback**, hints, and grading",
      "Built at CMU OAK Lab to explore how feedback affects learner behavior, extending an earlier version used in a study with 300 participants",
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
    tech: ["TypeScript", "React", "Next.js", "Tailwind", "Supabase", "Photon API", "NVIDIA Nemotron"],
    points: [
      "A full-stack outreach platform helping responders **prioritize and contact at-risk residents** after natural disasters",
      "Implemented NVIDIA's Nemotron to interpret resident replies and flag urgent requests",
      "Integrated the Photon API to send and receive texts with residents",
    ],
    team: ["Jiya Khurana", "Harleen Gill", "Pranay Chintakunta"],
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
      "A **reusable tutor template** that allows researchers to create practice activities for any subject",
      "Supports custom question banks with adaptive LLM feedback, integrated within Qualtrics",
      "Made for ongoing CMU OAK Lab classroom studies",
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

      <h1 className="flex items-center gap-3 text-3xl font-semibold">
        Projects
        <img src="/doodles/code.png" alt="" className="h-7" />
      </h1>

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
                Tech stack: {project.tech.join(", ")}
              </p>

              <ul className="mt-4 list-disc pl-5 text-sm text-gray-500 leading-relaxed space-y-1">
                {project.points.map((point) => (
                  <li key={point}>{withBold(point)}</li>
                ))}
              </ul>

              {project.team && (
                <p className="mt-3 text-sm text-gray-500">
                  Team: {project.team.join(", ")}
                </p>
              )}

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