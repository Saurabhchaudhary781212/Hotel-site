import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaHeart } from "react-icons/fa";

import StarRating from "./StarRating";
import { addToWishlist } from "../Redux/Slice/WishlistSlice";

export default function HotelCard({ hotel }) {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  function openDetails() {
    navigate(`/hotel/${hotel.id}`);
  }

  function addWishlist() {
    dispatch(addToWishlist(hotel));
  }

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl duration-300">

      
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="w-full h-64 object-cover cursor-pointer"
        onClick={openDetails}
      />

      

      <div className="p-5">

        <div className="flex justify-between items-start">

          <h2
            onClick={openDetails}
            className="text-2xl font-semibold cursor-pointer hover:text-blue-600"
          >
            {hotel.name}
          </h2>

          <button
            onClick={addWishlist}
            className="bg-red-500 hover:bg-red-600 rounded-full p-3"
          >
            <FaHeart />
          </button>

        </div>

        <p className="text-gray-500 mt-2">
           {hotel.location}
        </p>

        <div className="mt-3">
          <StarRating rating={hotel.rating} />
        </div>

        <p className="text-gray-600 mt-4 line-clamp-3">
          {hotel.description}
        </p>

        <div className="flex justify-between items-center mt-6">

          <h3 className="text-2xl font-bold text-green-600">
            ₹{Math.ceil(hotel.price)} /-
          </h3>

          <button
            onClick={openDetails}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
          >
            View Details
          </button>

        </div>

      </div>

    </div>
  );
}