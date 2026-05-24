import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-black border-b border-zinc-800 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-10 py-5">

        <div className="text-white text-2xl font-bold">
          DOBN CAPITAL
        </div>

        <div className="flex gap-8 text-white">

          <Link to="/">Home</Link>

          <Link to="/about">About Us</Link>

          <Link to="/products">Products</Link>

          <Link to="/services">Services</Link>

          <Link to="/support">Support</Link>
        </div>

        <div className="flex gap-4">

          <Link
            to="/login"
            className="border border-white text-white px-5 py-2 rounded-xl"
          >
            Login
          </Link>

          <Link
            to="/open-account"
            className="bg-white text-black px-5 py-2 rounded-xl font-bold"
          >
            Open Account
          </Link>
        </div>
      </div>
    </div>
  );
}