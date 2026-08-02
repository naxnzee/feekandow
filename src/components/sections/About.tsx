import Section from "@/components/layout/Section";

const facts = [
  {
    label: "📍 Based in",
    value: "Malang, Indonesia",
  },
  {
    label: "💻 Building",
    value: "Modern Web Experiences",
  },
  {
    label: "🎯 Learning",
    value: "Next.js & React",
  },
  {
    label: "🚀 Goal",
    value: "Full Stack Developer",
  },
];

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-16 lg:grid-cols-2">
        {/* LEFT */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
            About
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
            More than just writing code,
            <br />
            I'm building a story.
          </h2>

          <p className="mt-8 text-lg leading-8 text-zinc-400">
            Hi! I'm <span className="font-semibold text-white">Fiko Fernando</span>,
            a frontend developer from Indonesia who enjoys transforming ideas
            into modern, responsive, and meaningful digital experiences.
          </p>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            I believe every project is more than just writing code.
            It's about solving problems, learning something new,
            and creating products that people genuinely enjoy using.
          </p>

          <blockquote className="mt-10 border-l-2 border-blue-500 pl-6 italic text-zinc-500">
            "Every line of code is another step forward."
          </blockquote>
        </div>

        {/* RIGHT */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8">
          <h3 className="text-xl font-semibold">
            Quick Facts
          </h3>

          <div className="mt-8 space-y-6">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-center justify-between border-b border-zinc-800 pb-4"
              >
                <span className="text-zinc-500">
                  {fact.label}
                </span>

                <span className="font-medium text-white">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}