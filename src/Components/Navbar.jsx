import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaHotel } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";

export default function Navbar() {
  const wishlist = useSelector((state) => state.wishlist);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-100 to-green-100 shadow-md ">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4 ">

    

        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-700"
        >
          <FaHotel className="text-3xl" />
          StayFinder
        </Link>

    

        <div className="flex items-center gap-8 font-medium">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "hover:text-blue-600 duration-200"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/hotels"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "hover:text-blue-600 duration-200"
            }
          >
            Hotels
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600"
                : "hover:text-blue-600 duration-200"
            }
          >
            Contact
          </NavLink>

          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `relative flex items-center gap-2 ${
                isActive
                  ? "text-red-500"
                  : "hover:text-red-500 duration-200"
              }`
            }
          >
            <FaHeart />

            Wishlist

            <span className="absolute -top-3 -right-4 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
              {wishlist.length}
            </span>

          </NavLink>

        </div>

      </div>

    </nav>
  );
}