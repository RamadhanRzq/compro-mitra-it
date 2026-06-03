import {
  Globe,
  Smartphone,
  Server,
  Database,
  Cloud,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Company Profile, ERP, HRIS, POS, E-Commerce dan sistem custom.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Aplikasi Android dan iOS menggunakan teknologi modern.",
  },
  {
    icon: Server,
    title: "Dedicated Server",
    description:
      "Server performa tinggi untuk kebutuhan bisnis dan enterprise.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description:
      "Cloud hosting yang scalable dan aman.",
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "PostgreSQL, MySQL, SQL Server dan optimisasi database.",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    description:
      "Monitoring, backup, firewall dan keamanan server.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-primary-light"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Layanan Kami
          </h2>

          <p className="mt-4 text-gray-600">
            Solusi digital lengkap untuk bisnis modern.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition"
              >
                <Icon
                  size={50}
                  className="text-primary mb-5"
                />

                <h3 className="font-bold text-2xl mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}