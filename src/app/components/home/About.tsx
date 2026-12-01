import Header from "../general/Header";
import { LuBookOpen, LuTarget, LuLightbulb } from "react-icons/lu";

export default function About() {
  return (
    <section id="about" className="mx-auto w-[90%] max-w-6xl py-10">
      <Header title="About Me" />

      <div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6 text-gray-300 leading-8">
          <p>
            I&apos;m{" "}
            <span className="font-semibold text-white">Kenneth E. Izokun</span>,
            a software developer from Nigeria with a passion for building
            modern, responsive and user-friendly web applications. I enjoy
            solving problems through code and bringing ideas to life through
            technology.
          </p>

          <p>
            My primary tools for development are React, TypeScript and Next.js.
            I enjoy exploring new technologies, learning better ways to solve
            problems and continuously improving my skills as a developer.
          </p>

          <p>
            Although I&apos;ve always been fascinated by computers and
            technology, I decided to pursue a career in software engineering in
            2025. Since then, the journey has been both challenging and
            rewarding, giving me opportunities to learn, build real-world
            projects and grow as a developer.
          </p>

          <p>
            I pay close attention to detail in my work, taking time to ensure
            that every part of an application is functional, responsive and easy
            to use. I&apos;m passionate about creating meaningful digital
            experiences and always looking for opportunities to learn,
            contribute and grow.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-6 shadow-xl shadow-indigo-950/20">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-500/15 p-3 text-indigo-400">
                <LuBookOpen size={24} />
              </div>

              <div>
                <h3 className="mb-1 font-semibold text-white">My Journey</h3>
                <p className="text-sm leading-6 text-gray-400">
                  I began my journey into software engineering in 2025, turning
                  my long-standing interest in technology into a career path.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-500/15 p-3 text-indigo-400">
                <LuLightbulb size={24} />
              </div>

              <div>
                <h3 className="mb-1 font-semibold text-white">My Approach</h3>
                <p className="text-sm leading-6 text-gray-400">
                  I pay attention to detail and focus on building useful,
                  functional and user-friendly applications.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-500/15 p-3 text-indigo-400">
                <LuTarget size={24} />
              </div>

              <div>
                <h3 className="mb-1 font-semibold text-white">My Goal</h3>
                <p className="text-sm leading-6 text-gray-400">
                  To keep learning, growing as a developer and contributing to
                  meaningful projects that make a difference.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
