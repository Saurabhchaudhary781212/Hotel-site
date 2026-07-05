import {
  FaFacebook,
  FaInstagram,
  FaTelegram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">

      <div className="max-w-7xl mx-auto px-8 py-10 grid md:grid-cols-3 gap-10">

        {/* About */}

        <div>

          <h2 className="text-2xl font-bold mb-4">
            StayFinder
          </h2>

          <p className="text-gray-300 leading-7">
            Discover comfortable and affordable hotels across
            India. Book your perfect stay with ease.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h2 className="text-xl font-semibold mb-4">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-300">

            <li>Home</li>

            <li>Hotels</li>

            <li>Wishlist</li>

            <li>Contact</li>

          </ul>

        </div>

        {/* Social */}

        <div>

          <h2 className="text-xl font-semibold mb-4">
            Connect With Us
          </h2>

          <div className="flex gap-5 text-3xl">

            <FaFacebook className="hover:text-blue-500 cursor-pointer duration-200" />

            <FaInstagram className="hover:text-pink-500 cursor-pointer duration-200" />

            <FaTelegram className="hover:text-sky-400 cursor-pointer duration-200" />

          </div>

        </div>

      </div>

      <div className="border-t border-slate-700 text-center py-5 text-gray-400">

        © 2026 StayFinder. Made with React & Tailwind CSS.

      </div>

    </footer>
  );
}