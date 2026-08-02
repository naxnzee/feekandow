import Section from "@/components/layout/Section";

export default function Story() {
  return (
    <Section id="story">
      <div className="max-w-5xl">

        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
          Story
        </p>

        <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
          Beyond the Code.
        </h2>

        <div className="mt-10 space-y-6 text-lg leading-8 text-zinc-400">

          <p>
            I enjoy building modern websites that are clean, responsive,
            and easy to use. For me, great design is not only about
            appearance but also about creating a smooth and enjoyable
            user experience.
          </p>

          <p>
            Every project is an opportunity to learn something new,
            improve my skills, and write better code. I always strive
            to build interfaces that are simple, functional, and
            meaningful.
          </p>

        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 border-t border-zinc-800 pt-10">

          <div>
            <h3 className="text-4xl font-bold text-white">
              2+
            </h3>

            <p className="mt-2 text-zinc-500">
              Projects Built
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">
              3+
            </h3>

            <p className="mt-2 text-zinc-500">
              Technologies
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-white">
              ∞
            </h3>

            <p className="mt-2 text-zinc-500">
              Curiosity
            </p>
          </div>

        </div>

      </div>
    </Section>
  );
}