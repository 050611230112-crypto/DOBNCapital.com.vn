export default function LoginPage() {
  return (
    <div className="bg-black min-h-screen flex justify-center items-center">

      <div className="bg-zinc-900 p-12 rounded-3xl w-[450px]">

        <h1 className="text-white text-5xl font-bold mb-10">
          Login
        </h1>

        <input
          placeholder="Email"
          className="w-full p-4 rounded-xl mb-5"
        />

        <input
          placeholder="Password"
          type="password"
          className="w-full p-4 rounded-xl mb-5"
        />

        <button className="w-full bg-white text-black py-4 rounded-xl font-bold">
          Login
        </button>
      </div>
    </div>
  );
}