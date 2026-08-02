import Section from "@/components/layout/Section";
import {
  ArrowUpRight,
  Mail,
  FolderGit2,
  User,
} from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "frnndzfkoo@gmail.com",
    href: "mailto:frnndzfkoo@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/naxnzee",
    href: "https://github.com/naxnzee",
    icon: FolderGit2,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/fikofernando",
    href: "https://linkedin.com/in/fiko-fernando-20aba2392",
    icon: User,
  },
];

export default function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-end">
        {/* Left */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
            Contact
          </p>

          <h2 className="mt-5 max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Let&apos;s build something meaningful together.
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
            Whether you want to collaborate on a project, discuss an idea,
            or simply say hello, feel free to reach out.
          </p>

          {/* CTA */}
          <a
            href="mailto:fikofernandoo2930@gmail.com"
            className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-blue-500 px-6 py-3 font-medium text-white transition-all duration-300 hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Get In Touch
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* Right */}
        <div className="space-y-4">
          {contactLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/70 hover:bg-zinc-900 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-500/10 p-3 transition-colors duration-300 group-hover:bg-blue-500/20">
                    <Icon className="h-5 w-5 text-blue-500" />
                  </div>

                  <div>
                    <p className="text-sm text-zinc-500">
                      {link.label}
                    </p>

                    <p className="mt-1 font-medium text-white">
                      {link.value}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-zinc-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                />
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
}