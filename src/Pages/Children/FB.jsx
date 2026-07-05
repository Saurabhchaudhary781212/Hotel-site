import { FaFacebook } from "react-icons/fa";

export default function FB() {
  return (
    <div className="bg-blue-100 rounded-xl p-8 shadow-md text-center">

      <FaFacebook className="text-6xl text-blue-600 mx-auto mb-4" />

      <h2 className="text-3xl font-bold">
        Facebook
      </h2>

      <p className="mt-4 text-lg">
        StayFinder Official
      </p>

      <p className="text-gray-600 mt-2">
        Follow us for travel offers and hotel updates.
      </p>

    </div>
  );
}