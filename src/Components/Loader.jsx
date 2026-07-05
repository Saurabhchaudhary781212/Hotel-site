import { useEffect, useState } from "react";
import HotelCard from "../Components/HotelCard";

export default function Hotels() {
  const PAGE_SIZE = 12;

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const url = `https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${
    page * PAGE_SIZE
  }`;

  async function fetchHotels() {
    try {
      setLoading(true);

      const response = await fetch(url);
      const result = await response.json();

      setHotels(result.data);
      setTotalCount(result.count);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHotels();
  }, [page]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">

        <div className="text-center">

          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <h2 className="mt-5 text-xl font-semibold">
            Loading Hotels...
          </h2>

        </div>

      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold text-center mb-3">
        Explore Hotels
      </h1>

      <p className="text-center text-gray-500 mb-10">
        {totalCount} Hotels Available
      </p>

      {/* Hotel Grid */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {hotels.map((hotel) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
          />
        ))}

      </div>

      {/* Pagination */}

      <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">

        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="bg-gray-200 text-black hover:bg-gray-300 disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => (

          <button
            key={index}
            onClick={() => setPage(index)}
            className={`w-10 h-10 rounded-lg font-semibold transition

            ${
              page === index
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }
            
            `}
          >
            {index + 1}
          </button>

        ))}

        <button
          disabled={page === totalPages - 1}
          onClick={() => setPage(page + 1)}
          className="bg-gray-200 text-black hover:bg-gray-300 disabled:opacity-40"
        >
          Next
        </button>

      </div>

    </div>
  );
}