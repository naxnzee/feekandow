import Section from "@/components/layout/Section";
import { skillGroups } from "@/data/skills";

export default function TechStack() {
  return (
    <Section id="skills">
      <div>
        {/* Heading */}
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
          Tech Stack
        </p>

        <h2 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          Tools I use to turn ideas into digital experiences.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          Teknologi yang saya gunakan untuk belajar, bereksperimen, dan
          membangun proyek web modern.
        </p>

        {/* Skill Groups */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.category}
              className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/70"
            >
              <h3 className="text-xl font-semibold text-white">
                {group.category}
              </h3>

              <p className="mt-4 leading-7 text-zinc-400">
                {group.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}