import Section from "../layout/Section";

const projects = [
  {
    title: "Ganco'an",
    description:
      "Website pemesanan makanan berbasis web yang memudahkan pelanggan melakukan transaksi digital.",
    tech: ["Next.js", "Tailwind CSS", "React"],
  },
  {
    title: "Ramadify",
    description:
      "Platform marketplace digital product dengan tampilan modern dan responsif.",
    tech: ["React", "Vite", "Node.js"],
  },
  {
    title: "Smart Trash",
    description:
      "Project IoT tempat sampah otomatis menggunakan sensor ultrasonik dan ESP8266.",
    tech: ["ESP8266", "Arduino", "IoT"],
  },
];

export default function Work() {
  return (
    <Section id="work">
      <div>
        <p className="text-blue-500 tracking-widest text-sm">
          PROJECTS
        </p>

        <h2 className="text-4xl font-bold mt-3">
          My Work
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="border border-neutral-800 rounded-2xl p-6 hover:-translate-y-2 transition"
            >
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="text-neutral-400 mt-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="text-xs border px-3 py-1 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}