export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-primary text-white"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold">
          Hubungi Kami
        </h2>

        <p className="mt-4 text-white/80">
          Konsultasikan kebutuhan website,
          aplikasi, cloud dan server Anda.
        </p>

        <form className="mt-12 space-y-4">
          <input
            type="text"
            placeholder="Nama"
            className="w-full p-4 rounded-xl text-white bg-white/20 placeholder:text-white/60"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-xl text-white bg-white/20 placeholder:text-white/60"
          />

          <input
            type="text"
            placeholder="Nomor WhatsApp"
            className="w-full p-4 rounded-xl text-white bg-white/20 placeholder:text-white/60"
          />

          <textarea
            rows={5}
            placeholder="Pesan"
            className="w-full p-4 rounded-xl text-white bg-white/20 placeholder:text-white/60"
          />

          <button
            type="submit"
            className="bg-white text-primary px-8 py-4 rounded-xl font-bold"
          >
            Kirim Pesan
          </button>
        </form>
      </div>
    </section>
  );
}