import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../Components/Footer";
import {
  FaHotel,
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUserFriends,
} from "react-icons/fa";
// navigate(`/hotels?city=${destination}`);

export default function Home() {
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  return (
    <>
      <section className="min-h-screen bg-slate-100 ">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-center px-8 py-16 gap-10">
          <div>
            <p className="text-blue-600 font-semibold tracking-widest uppercase">
              Best Hotel Booking
            </p>

            <h1 className="text-6xl font-bold mt-5 leading-tight">
              Find Your
              <span className="text-blue-600"> Perfect Stay</span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg">
              Discover luxury hotels, budget rooms and holiday resorts across
              India with the best prices.
            </p>

            <div className="mt-8 flex gap-4">
              <Link to="/hotels">
                <button className="bg-blue-600 text-white px-7 py-3 rounded-full hover:bg-blue-500">
                  Book Now
                </button>
              </Link>

              <button className="border border--600 text-blue-600 px-7 py-3 rounded-full hover:bg-blue-600 hover:text-white">
                Learn More
              </button>
            </div>
          </div>

          {/* Right */}
          <div>
            <img
              src="https://i.pinimg.com/webp/736x/43/84/a2/4384a232381bd4844daecfeaff129aa0.webp"
              alt="Hotel"
              className=" h-[500px] w-[600px] rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        <div className="max-w-6xl mx-auto -mt-10 bg-white rounded-3xl shadow-xl p-8">
          <div className="grid md:grid-cols-4 gap-5">
            <div className="flex items-center gap-3 border rounded-xl p-4">
              <FaMapMarkerAlt className="text-blue-600 text-xl" />
              <input
                type="text"
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="outline-none w-full"
              />
            </div>

            <div className="flex items-center gap-3 border rounded-xl p-4">
              <FaCalendarAlt className="text-blue-600 text-xl" />
              <input type="date" className="outline-none w-full" />
            </div>

            <div className="flex items-center gap-3 border rounded-xl p-4">
              <FaUserFriends className="text-blue-600 text-xl" />
              <select className="outline-none w-full">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
              </select>
            </div>

            <button
              onClick={() => navigate(`/hotels?city=${destination}`)}
              className="bg-blue-600 text-white rounded-xl hover:bg-blue-700"
            >
              Search Hotels
            </button>
          </div>
        </div>
      </section>

      <section className=" mt-5 py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14">
            Our Facilities
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <FaHotel />,
                title: "Luxury Rooms",
                desc: "Modern rooms with premium comfort.",
              },
              {
                icon: <FaWifi />,
                title: "Free WiFi",
                desc: "High-speed internet everywhere.",
              },
              {
                icon: <FaSwimmingPool />,
                title: "Swimming Pool",
                desc: "Relax with beautiful pools.",
              },
              {
                icon: <FaUtensils />,
                title: "Restaurant",
                desc: "Enjoy delicious food & drinks.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-slate-50 p-8 text-center hover:bg-blue-600 hover:text-white duration-300 shadow-md"
              >
                <div className="text-5xl mb-5 flex justify-center">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-semibold">{item.title}</h3>

                <p className="mt-3">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14">
            Explore Destinations
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                city: "Rajesthan",
                img: "https://plus.unsplash.com/premium_photo-1697730388194-0f8f7943dbad?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                city: "Kerala",
                img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                city: "Manali",
                img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
              },
            ].map((item) => (
              <div
                key={item.city}
                className="relative rounded-3xl overflow-hidden group shadow-lg"
              >
                <img
                  src={item.img}
                  alt={item.city}
                  className="h-96 w-full object-cover group-hover:scale-110 duration-500"
                />

                <div className="absolute inset-0 bg-black/40 flex items-end p-8">
                  <div className="text-white">
                    <h2 className="text-3xl font-bold">{item.city}</h2>

                    <p>Discover amazing hotels</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-purple-700 to-yellow-700">
        <div className="max-w-5xl mx-auto text-center text-white px-6">
          <h2 className="text-5xl font-bold">
            Your Dream Vacation Starts Here
          </h2>

          <p className="mt-6 text-lg">
            Find the best hotels at the lowest prices with StayFinder.
          </p>

          <Link to="/hotels">
            <button className="mt-10 bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:scale-105 duration-300">
              Explore Hotels
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
