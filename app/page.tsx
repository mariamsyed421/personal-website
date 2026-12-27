import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

const pill =
  "flex items-center gap-2 bg-white border-2 border-[#f5b3c3] text-[#e0688a] font-medium rounded-full px-5 py-2 shadow-[4px_4px_0_0_#f5b3c3] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#f5b3c3] transition-all";

export default function Home() {
  return (
    <main className="w-full max-w-4xl mx-auto px-6 py-16">

      <section className="pt-10 pb-12">
        <h1 className="text-5xl font-semibold tracking-tight">Mariam Syed</h1>
        <p className="mt-3 text-lg text-gray-500">CS + Cognitive Science at UT Dallas</p>
      </section>

      <div className="relative">
      <img src="/doodles/tulips.png" alt="" className="absolute right-6 -top-[34px] h-10 md:right-10 md:-top-[70px] md:h-20" />
      <section
        id="about"
        className="bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
      >
        <h2 className="text-2xl font-semibold">About</h2>
        <p className="mt-3 text-base text-gray-500 leading-relaxed">
          I’m a Computer Science and Cognitive Science student at UT Dallas, concentrating in Human-Computer Interaction and AI/Computational Modeling. I’m interested in building full-stack applications and designing technology that can improve the way people learn and work. Feel free to reach out to me at{" "}
          <a href="mailto:mariam.syed@utdallas.edu" className="underline underline-offset-4 decoration-[#e0688a]">mariam.syed@utdallas.edu</a>!
          <img src="/doodles/envelope.png" alt="" className="inline-block h-6 ml-1 align-middle" />
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-base">
          <a href="https://github.com/mariamsyed421" target="_blank" className={pill}>
            <FaGithub size={20} /> mariamsyed421
          </a>
          <a href="https://www.linkedin.com/in/mariam-syed1/" target="_blank" className={pill}>
            <FaLinkedin size={20} /> mariam-syed1
          </a>
        </div>
      </section>
      </div>

      <div className="mt-8 flex justify-center">
        <Link href="/projects" className={pill + " w-fit"}>
          Projects <FiArrowRight size={18} />
        </Link>
      </div>
    </main>
  )
}