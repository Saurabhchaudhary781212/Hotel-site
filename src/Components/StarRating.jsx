import { FaStar } from "react-icons/fa";

export default function StarRating({ rating }) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    stars.push(
      <FaStar
        key={i}
        className={`${
          i <= Math.round(rating)
            ? "text-yellow-400"
            : "text-gray-300"
        }`}
      />
    );
  }

  return (
    <div className="flex items-center gap-1">
      {stars}
      <span className="ml-2 text-sm text-gray-600">
        ({rating})
      </span>
    </div>
  );
}