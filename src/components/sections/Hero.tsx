import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen bg-linear-to-r from-primary-dark to-primary flex items-center">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          <h1 className="text-white text-6xl md:text-7xl font-bold">
            Build Your Digital Future
          </h1>

          <p className="text-white/80 text-xl mt-6 max-w-2xl">
            Website Development, Mobile Apps,
            Cloud Infrastructure, VPS dan
            Dedicated Server.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="bg-white text-primary px-8 py-4 rounded-xl font-semibold">
              Konsultasi Gratis
            </button>

            <button className="border border-white text-white px-8 py-4 rounded-xl">
              Portfolio
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}