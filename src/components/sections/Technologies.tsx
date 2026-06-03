const techs = [
  "React",
  "Vue",
  "Laravel",
  "NodeJS",
  "NestJS",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Kubernetes",
  "Cloudflare",
  "AWS",
  "Google Cloud",
];

export default function Technologies() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-5xl font-bold">
          Technologies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {techs.map((tech) => (
            <div
              key={tech}
              className="bg-white rounded-2xl shadow p-6 text-center font-semibold"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}