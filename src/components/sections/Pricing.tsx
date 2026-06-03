const plans = [
  {
    name: "Starter",
    price: "100.000",
    specs: [
      "1 Core CPU",
      "2 GB RAM",
      "50 GB SSD",
      "1 TB Bandwidth",
    ],
  },
  {
    name: "Business",
    price: "250.000",
    specs: [
      "2 Core CPU",
      "4 GB RAM",
      "100 GB SSD",
      "3 TB Bandwidth",
    ],
  },
  {
    name: "Enterprise",
    price: "500.000",
    specs: [
      "4 Core CPU",
      "8 GB RAM",
      "200 GB SSD",
      "Unlimited Bandwidth",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-5xl font-bold">
          VPS Pricing
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              <h3 className="text-3xl font-bold">
                {plan.name}
              </h3>

              <div className="text-primary text-5xl font-bold mt-6">
                Rp {plan.price}
              </div>

              <p className="text-gray-500">
                / bulan
              </p>

              <ul className="mt-8 space-y-4">
                {plan.specs.map((spec) => (
                  <li key={spec}>
                    ✓ {spec}
                  </li>
                ))}
              </ul>

              <button className="w-full mt-8 bg-primary text-white py-3 rounded-xl">
                Order Sekarang
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}