import { FaEye, FaRegBookmark, FaShareAlt, FaStar } from "react-icons/fa";
import { Link } from "react-router";

const NewseCart = ({ news }) => {
  const {
    title,
    author = {},
    image_url,
    details = "",
    total_view,
    rating = {},
  } = news || {};

  return (
    <div className="bg-base-100 border shadow-sm mb-4">
      <div className="flex justify-between items-center bg-base-200 p-4 rounded-t-lg">
        <div className="flex items-center gap-3">
          <img src={author.img} className="w-10 h-10 rounded-full" alt="" />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
              {author?.published_date?.split(" ")?.[0] || "No date"}
            </p>
          </div>
        </div>

        <div className="flex gap-3 text-gray-500 text-lg">
          <FaRegBookmark className="cursor-pointer" />
          <FaShareAlt className="cursor-pointer" />
        </div>
      </div>

      <div className="p-4">
        <h2 className="text-lg font-bold mb-3">{title}</h2>

        <img
          src={image_url}
          className="w-full h-56 object-cover rounded-md mb-4"
          alt=""
        />

        <p className="text-sm text-gray-600">
          {details.slice(0, 180)}...
          <Link to={`/news/${news._id}`}>
            <span className="text-orange-500 font-semibold cursor-pointer ml-1">
              Read More
            </span>
          </Link>
        </p>

        <div className="flex justify-between items-center mt-4 border-t pt-3">
          <div className="flex items-center gap-1 text-orange-400">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="text-gray-700 ml-2 text-sm">{rating.number}</span>
          </div>

          <div className="flex items-center gap-1 text-gray-500">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewseCart;
