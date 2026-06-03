const faqs = [
  {
    question:
      "Berapa lama pengerjaan website?",
    answer:
      "Umumnya 2-8 minggu tergantung kompleksitas.",
  },
  {
    question:
      "Apakah menyediakan hosting?",
    answer:
      "Ya, tersedia VPS dan Dedicated Server.",
  },
  {
    question:
      "Apakah bisa custom sistem?",
    answer:
      "Bisa, kami menerima pengembangan sistem sesuai kebutuhan bisnis.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-center text-5xl font-bold">
          FAQ
        </h2>

        <div className="space-y-6 mt-16">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-white p-6 rounded-2xl shadow"
            >
              <h3 className="font-bold text-xl">
                {faq.question}
              </h3>

              <p className="mt-3 text-gray-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}