import { Link, Outlet } from "react-router-dom";
import {
  FaTelegramPlane,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6">

      <h1 className="text-4xl font-bold text-center mb-4">
        Contact Us
      </h1>

      <p className="text-center text-gray-500 mb-10">
        We'd love to hear from you. Reach us through any platform below.
      </p>

      <div className="grid md:grid-cols-3 gap-8">

        <Link to="tp">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition text-center cursor-pointer">

            <FaTelegramPlane className="text-6xl text-sky-500 mx-auto mb-5" />

            <h2 className="text-2xl font-semibold">
              Telegram
            </h2>

            <p className="text-gray-500 mt-2">
              Chat with our support team.
            </p>

          </div>
        </Link>

        <Link to="fb">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition text-center cursor-pointer">

            <FaFacebook className="text-6xl text-blue-600 mx-auto mb-5" />

            <h2 className="text-2xl font-semibold">
              Facebook
            </h2>

            <p className="text-gray-500 mt-2">
              Follow us on Facebook.
            </p>

          </div>
        </Link>

        <Link to="ig">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition text-center cursor-pointer">

            <FaInstagram className="text-6xl text-pink-500 mx-auto mb-5" />

            <h2 className="text-2xl font-semibold">
              Instagram
            </h2>

            <p className="text-gray-500 mt-2">
              See our latest updates.
            </p>

          </div>
        </Link>

      </div>

      <div className="mt-12">
        <Outlet />
      </div>

    </div>
  );
}