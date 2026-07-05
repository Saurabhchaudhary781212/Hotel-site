import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../Redux/Slice/WishlistSlice.jsx";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Wishlist() {

  const wishlist = useSelector((state) => state.wishlist);

  const dispatch = useDispatch();

  if (wishlist.length === 0) {
    return (
      <div className="h-[70vh] flex flex-col justify-center items-center">

        <h1 className="text-5xl font-bold">
          ❤️ Wishlist Empty
        </h1>

        <p className="mt-4 text-gray-500">
          Add your favourite hotels.
        </p>

        <Link to="/hotels">

          <button className="mt-8 bg-blue-600 px-6 py-3 rounded-lg">
            Explore Hotels
          </button>

        </Link>

      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">

      <h1 className="text-4xl font-bold mb-10">
        My Wishlist
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {wishlist.map((hotel) => (

          <div
            key={hotel.id}
            className="bg-red-100 rounded-xl shadow-lg overflow-hidden"
          >

            <img
              src={hotel.thumbnail}
              alt={hotel.name}
              className="h-60 w-full object-cover"
            />

            <div className="p-5">

              <h2 className="text-2xl font-semibold">
                {hotel.name}
              </h2>

              <p className="text-gray-500 mt-2">
                {hotel.location}
              </p>

              <div className="flex justify-between">

              <h3 className="text-green-600 text-2xl font-bold mt-4 left-0">
                ₹ {Math.ceil(hotel.price)} /-
              </h3>

              <button
                onClick={() =>
                  dispatch(removeFromWishlist(hotel.id))
                }
                className=" flex  justify-around my-5 py-2 w-25 h-10 text-white bg-red-600 rounded-[10%] disabled:opacity-40 hover:bg-red-500 "
              >
                <FaTrash />
                Remove
              </button>
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}