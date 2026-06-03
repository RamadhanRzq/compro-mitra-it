const testimonials = [
  {
    name: "Budi Santoso",
    company: "PT ABC",
    review:
      "Pelayanan sangat profesional dan pengerjaan cepat.",
  },
  {
    name: "Andi Wijaya",
    company: "CV Maju Jaya",
    review:
      "Server stabil dan support sangat responsif.",
  },
  {
    name: "Rina Putri",
    company: "PT Digital Nusantara",
    review:
      "Aplikasi berjalan lancar dan sesuai kebutuhan.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-5xl font-bold">
          Testimonial
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              <p className="italic">
                "{item.review}"
              </p>

              <div className="mt-6">
                <h4 className="font-bold">
                  {item.name}
                </h4>

                <span className="text-gray-500">
                  {item.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}