export default function ProductPage() {
  return (
    <div className="bg-black text-white min-h-screen px-10 py-32">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-6xl font-bold mb-20">
          Products
        </h1>

        <div className="grid grid-cols-2 gap-10">

          <div className="bg-zinc-900 p-10 rounded-3xl">
            Securities Brokerage
          </div>

          <div className="bg-zinc-900 p-10 rounded-3xl">
            Portfolio Management
          </div>

          <div className="bg-zinc-900 p-10 rounded-3xl">
            Financial Planning
          </div>

          <div className="bg-zinc-900 p-10 rounded-3xl">
            AI Robo Advisory
          </div>
        </div>
      </div>
    </div>
  );
}