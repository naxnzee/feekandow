import Section from "@/components/layout/Section";
import TimelineItem from "@/components/journey/TimelineItem";
import { journey } from "@/data/journey";

export default function Journey() {
  return (
    <Section id="journey">
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <div className="mb-20">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
            Journey
          </p>

          <h2 className="mt-4 text-5xl font-bold leading-tight md:text-6xl">
            Every developer
            <br />
            starts somewhere.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Every project, every challenge, and every mistake has shaped me
            into the developer I am today.
          </p>
        </div>

        {/* Timeline */}
        <div>
          {journey.map((item) => (
            <TimelineItem
              key={item.title}
              year={item.year}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

      </div>
    </Section>
  );
}