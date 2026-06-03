const stats = [
  {
    value: "150+",
    label: "Projects",
  },
  {
    value: "50+",
    label: "Clients",
  },
  {
    value: "99.9%",
    label: "Uptime",
  },
  {
    value: "24/7",
    label: "Support",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        {stats.map((item) => (
          <div
            key={item.label}
            className="text-center"
          >
            <h2 className="text-5xl font-bold text-primary">
              {item.value}
            </h2>

            <p className="mt-2 text-gray-500">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}