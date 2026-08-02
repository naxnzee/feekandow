import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type ProjectCardProps = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  previewUrl: string;
  tech: string[];
  github: string;
  demo: string;
};

export default function ProjectCard({
  title,
  subtitle,
  description,
  image,
  previewUrl,
  tech,
  github,
  demo,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/50 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/70 hover:shadow-2xl hover:shadow-blue-500/10">
      {/* Browser Preview */}
      <div className="bg-zinc-950 p-6 md:p-8">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900 shadow-xl transition-all duration-500 group-hover:border-blue-500/50">
          
          {/* Browser Bar */}
          <div className="flex h-12 items-center gap-4 border-b border-zinc-700 px-4 transition-colors duration-500 group-hover:border-blue-500/40">
            {/* Browser Buttons */}
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            {/* URL */}
            <div className="flex-1 truncate rounded-md border border-zinc-700 bg-zinc-800 px-4 py-1.5 text-center text-xs text-zinc-500 transition-all duration-500 group-hover:border-blue-500/40 group-hover:text-zinc-300">
              {previewUrl}
            </div>
          </div>

          {/* Preview */}
          <div className="relative aspect-video overflow-hidden bg-zinc-800/60">
            <div className="absolute inset-0 z-10 bg-blue-500/0 transition-all duration-500 group-hover:bg-blue-500/10" />

            {image ? (
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <p className="text-sm font-medium text-zinc-400">
                    Website Preview
                  </p>

                  <p className="mt-2 text-xs text-zinc-600">
                    Screenshot coming soon
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-10">
        {/* Subtitle */}
        <p className="text-sm uppercase tracking-widest text-blue-500">
          {subtitle}
        </p>

        {/* Title */}
        <h3 className="mt-3 text-3xl font-bold tracking-tight text-white transition-colors duration-500 group-hover:text-blue-400">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition-colors duration-300 hover:border-blue-500 hover:text-white"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-8 flex flex-wrap gap-4">
          {demo && demo !== "#" && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/5 px-4 py-2 text-sm font-medium text-blue-400 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10"
            >
              <ExternalLink
                size={18}
                className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
              <span>View Live</span>
            </a>
          )}

          {github && github !== "#" && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-300 transition-all duration-300 hover:border-white hover:text-white"
            >
              <FaGithub
                className="h-[18px] w-[18px] transition-transform duration-300 group-hover/link:rotate-12"
              />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}