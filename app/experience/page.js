const experiences = [
  {
    role: "NSF REU Research Intern",
    org: "Carnegie Mellon University, HCII, OAK Lab",
    logo: "/logos/cmu.jpg",
    dates: "May 2026 – Aug 2026",
    points: [
      "Built an **adaptive Python tutor platform** in JavaScript with real-time feedback and error diagnostics",
      "Designed and ran a **study (n=300)** testing how the tutoring platform shapes learner behavior and metacognition",
      "Analyzed A/B results in R: real-time feedback cut overconfidence 25 points, raised topic prioritization 9 points",
    ],
  },
  {
    role: "Software Developer | ACM Projects",
    org: "UT Dallas ACM",
    logo: "/logos/acm.jpg",
    dates: "Jan 2026 – May 2026",
    points: [
      "Developed **Socratic**, an AI tutoring web app personalized to each student’s course materials, on a team of 4",
      "Led **UI/UX and frontend development**, building chat, quiz, and progress interfaces in React, Next.js, and Tailwind",
      "Implemented a RAG pipeline (LangChain, Pinecone) grounding AI responses and quizzes in course content",
    ],
  },
  {
    role: "Design Officer | ACM Archives",
    org: "UT Dallas ACM",
    logo: "/logos/acm.jpg",
    dates: "May 2026 – Present",
    points: [
      "Designing graphics that document each ACM division's events and officers",
      "Collaborating with design officers and leads to refine layouts and graphics through feedback",
    ],
  },
  {
    role: "Undergraduate Research Assistant",
    org: "UT Dallas, COINS Lab",
    logo: "/logos/utd.jpg",
    dates: "Aug 2026 – Present",
    points: [
      "Building **Bayesian network models in R** to infer students’ mathematics skill mastery from assessment data and support personalized instruction",
      "Modeling ACED, a published adaptive math test, as a diagnostic network of **12 latent skills and 230 students**",
      "Comparing 9 models to evaluate tradeoffs between model complexity and diagnostic accuracy",
    ],
  },
  {
    role: "Math & Reading Tutor",
    org: "BookNook Learning, Littera Education, Tutorax",
    logo: "/logos/booknook.jpg",
    dates: "Oct 2024 – May 2026",
    points: [
      "Led **500+ K-8 math and reading sessions** across multiple platforms, adapting instruction to skill gaps",
      "Tracked student progress, documenting curriculum mastery and engagement",
    ],
  },
];

function withBold(text) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-700">{part}</strong> : part
  );
}

export default function Experience() {
  return (
    <main className="w-full max-w-4xl mx-auto px-6 py-16">

      <h1 className="flex items-center gap-3 text-3xl font-semibold">
        Experience
        <img src="/doodles/lightbulb.png" alt="" className="h-14" />
      </h1>

      <div className="mt-10 flex flex-col gap-5">
        {experiences.map((exp) => (
          <div
            key={exp.role + exp.org}
            className="bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-6 flex gap-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
          >
            <img
              src={exp.logo}
              alt={exp.org}
              className="w-12 h-12 rounded-lg object-cover shrink-0"
            />
            <div className="flex-1">
              <div className="flex justify-between items-baseline gap-4">
                <h2 className="text-base font-medium">{exp.role}</h2>
                <span className="text-xs text-gray-500 shrink-0">{exp.dates}</span>
              </div>
              <p className="text-sm text-gray-500">{exp.org}</p>
              <ul className="mt-3 list-disc pl-5 text-sm text-gray-500 leading-relaxed space-y-1">
                {exp.points.map((point) => (
                  <li key={point}>{withBold(point)}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}