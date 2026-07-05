import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaStar, FaMapMarkerAlt, FaWifi, FaSwimmingPool, FaParking } from "react-icons/fa";

export default function HotelDetails() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchHotel() {
    try {
      setLoading(true);

      const res = await fetch(
        `https://demohotelsapi.pythonanywhere.com/hotels/${id}`
      );

      const data = await res.json();

      setHotel(data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHotel();
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold">Hotel Not Found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="w-full h-[450px] object-cover rounded-2xl shadow-lg"
      />

      <div className="mt-8">

        <h1 className="text-5xl font-bold">
          {hotel.name}
        </h1>

        <div className="flex items-center gap-2 mt-4 text-lg">
          <FaMapMarkerAlt className="text-red-500" />
          {hotel.location}
        </div>

        <div className="flex items-center gap-2 mt-3">
          <FaStar className="text-yellow-500" />
          <span>{hotel.rating} / 5</span>
        </div>

        <h2 className="text-3xl font-bold text-green-600 mt-6">
          ₹ {Math.ceil(hotel.price)} /-
        </h2>

        <p className="mt-6 text-gray-600 leading-8">
          {hotel.description}
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <FaWifi className="text-4xl mx-auto text-blue-500 mb-3" />
          <h3 className="font-semibold">Free WiFi</h3>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <FaSwimmingPool className="text-4xl mx-auto text-blue-500 mb-3" />
          <h3 className="font-semibold">Swimming Pool</h3>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <FaParking className="text-4xl mx-auto text-blue-500 mb-3" />
          <h3 className="font-semibold">Free Parking</h3>
        </div>

      </div>

    </div>
  );
}