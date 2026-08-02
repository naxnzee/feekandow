import Link from "next/link";
import {
  ArrowUp,
  FolderGit2,
  Mail,
  User,
} from "lucide-react";

const footerLinks = [
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "Journey",
    href: "#journey",
  },
  {
    label: "Story",
    href: "#story",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="group text-2xl font-bold tracking-tight"
            >
              <span className="transition-colors duration-300 group-hover:text-blue-400">
                Feekandow
              </span>

              <span className="text-blue-500 transition-transform duration-300 group-hover:scale-125">
                .
              </span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-500">
              Personal portfolio crafted by Fiko Fernando.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-3">

              <a
                href="https://github.com/naxnzee"
                className="rounded-xl border border-zinc-800 p-3 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10"
              >
                <FolderGit2 size={18} />
              </a>

              <a
                href="mailto:frnndzfkoo@gmail.com"
                className="rounded-xl border border-zinc-800 p-3 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10"
              >
                <Mail size={18} />
              </a>

              <a
                href="https://linkedin.com/in/fiko-fernando-20aba2392"
                className="rounded-xl border border-zinc-800 p-3 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10"
              >
                <User size={18} />
              </a>

            </div>

          </div>

          {/* Navigation */}
          <div className="flex flex-col items-start gap-8 md:items-end">

            <nav>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Back to Top */}
            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 px-4 py-2 text-sm text-zinc-400 transition-all duration-300 hover:border-blue-500 hover:text-white"
            >
              <ArrowUp size={16} />
              Back to Top
            </Link>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t border-zinc-800 pt-6 text-sm text-zinc-600 md:flex-row md:items-center md:justify-between">

          <p>
            © 2026 <span className="text-zinc-300">Feekandow</span>. Built with
            ❤️ using Next.js & Tailwind CSS.
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="text-zinc-300">
              Fiko Fernando
            </span>
          </p>

        </div>

      </div>
    </footer>
  );
}