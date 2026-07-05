import { FaInstagram } from "react-icons/fa";

export default function IG() {
  return (
    <div className="bg-pink-100 rounded-xl p-8 shadow-md text-center">

      <FaInstagram className="text-6xl text-pink-500 mx-auto mb-4" />

      <h2 className="text-3xl font-bold">
        Instagram
      </h2>

      <p className="mt-4 text-lg">
        @stayfinder
      </p>

      <p className="text-gray-600 mt-2">
        Follow us for reels, destinations and travel stories.
      </p>

    </div>
  );
}