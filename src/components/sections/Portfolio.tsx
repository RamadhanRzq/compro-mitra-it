const projects = [
  {
    title: "HRIS System",
    category: "Human Resource",
  },
  {
    title: "Point Of Sales",
    category: "Retail",
  },
  {
    title: "E-Commerce Platform",
    category: "Marketplace",
  },
  {
    title: "Company Profile",
    category: "Corporate",
  },
  {
    title: "Inventory Management",
    category: "Warehouse",
  },
  {
    title: "Cloud Dashboard",
    category: "Infrastructure",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center">
          Portfolio
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {projects.map((project) => (
            <div
              key={project.title}
              className="overflow-hidden rounded-3xl shadow-lg bg-white"
            >
              <img
                src={`https://picsum.photos/600/400?random=${project.title}`}
                alt={project.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
                <span className="text-primary text-sm">
                  {project.category}
                </span>

                <h3 className="font-bold text-2xl mt-2">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}