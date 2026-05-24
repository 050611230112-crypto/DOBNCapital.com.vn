export default function AboutPage() {
  return (
    <div className="bg-black text-white min-h-screen px-10 py-32">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-6xl font-bold mb-20">
          About DOBN Capital
        </h1>

        <section className="mb-20">

          <h2 className="text-4xl font-bold mb-5">
            Vision
          </h2>

          <p className="text-gray-400 text-xl">
            To become a leading AI-driven
            investment platform in ASEAN.
          </p>
        </section>

        <section>

          <h2 className="text-4xl font-bold mb-5">
            Mission
          </h2>

          <p className="text-gray-400 text-xl">
            Deliver intelligent financial solutions
            for modern investors.
          </p>
        </section>
      </div>
    </div>
  );
}