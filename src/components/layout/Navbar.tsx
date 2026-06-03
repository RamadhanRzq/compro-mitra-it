import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <h1 className="font-bold text-2xl text-primary">
          Mitra Digital
        </h1>

        <ul className="hidden md:flex gap-8">
          <li><a href="#services">Services</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button
          onClick={() => {
            document
              .getElementById("contact")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }}
          className="hidden md:block bg-primary text-white px-5 py-2 rounded-xl hover:bg-primary-dark transition"
        >
          Konsultasi
        </button>

        <Menu className="md:hidden" />
      </div>
    </nav>
  );
}