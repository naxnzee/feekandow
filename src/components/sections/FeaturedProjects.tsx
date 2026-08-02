import Section from "@/components/layout/Section";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <Section id="work">
      <div>
        {/* Heading */}
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
          Featured Projects
        </p>

        <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
          Selected works that represent
          <br />
          my journey and growth.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          Every project reflects a stage in my learning journey—from exploring
          new technologies to solving real-world problems through clean and
          modern web experiences.
        </p>

        {/* Cards */}
        <div className="mt-16 space-y-10">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              subtitle={project.subtitle}
              description={project.description}
              image={project.image}
              previewUrl={project.previewUrl}
              tech={project.tech}
              github={project.github}
              demo={project.demo}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}