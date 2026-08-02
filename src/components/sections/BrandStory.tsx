import Section from "@/components/layout/Section";

export default function BrandStory() {
  return (
    <Section id="story">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        {/* LEFT */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
            The Story
          </p>

          <h2 className="mt-5 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Why
            <br />
            Feekandow?
          </h2>

          <p className="mt-8 max-w-md text-lg leading-8 text-zinc-500">
            An unusual spelling with a personal meaning behind it.
          </p>
        </div>

        {/* RIGHT */}
        <div className="space-y-6 text-lg leading-8 text-zinc-400">
          <p>
            <span className="font-semibold text-white">Feekandow</span> began
            as a playful reinterpretation of my real name,{" "}
            <span className="font-semibold text-white">Fiko Fernando</span>.
          </p>

          <p>
            The spelling is intentionally different and unique, but when it is
            spoken, it still carries a rhythm that feels close to my name.
            That small connection is what makes the brand personal.
          </p>

          <p>
            Feekandow is the digital space where I document what I build, what
            I learn, and how I continue growing as a developer.
          </p>

          <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
              Brand
            </p>

            <p className="mt-3 text-2xl font-bold text-white">
              Feekandow
            </p>

            <p className="mt-2 text-zinc-400">
              A personal brand crafted by Fiko Fernando.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}