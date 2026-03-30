import { useLoaderData } from "react-router";
import NewseCart from "../../Layouts/Layout-Componante/NewseCart/NewseCart";

export default function CatagoryNewse() {
  const { data: news } = useLoaderData();
  return (
    <div>
      <h3 className="font-bold mb-4">Dragon News Home</h3>
      <div>
        {news.map((singleNews) => (
          <NewseCart key={singleNews._id} news={singleNews}></NewseCart>
        ))}
      </div>
    </div>
  );
}
