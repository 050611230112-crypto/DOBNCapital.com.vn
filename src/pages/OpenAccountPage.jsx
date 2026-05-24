export default function OpenAccountPage() {
  return (
    <div className="bg-black text-white min-h-screen px-10 py-32">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-6xl font-bold mb-16">
          Open Account
        </h1>

        <div className="space-y-5">

          <input
            placeholder="Full Name"
            className="w-full p-5 rounded-2xl text-black"
          />

          <input
            placeholder="Phone Number"
            className="w-full p-5 rounded-2xl text-black"
          />

          <input
            placeholder="Email"
            className="w-full p-5 rounded-2xl text-black"
          />

          <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}