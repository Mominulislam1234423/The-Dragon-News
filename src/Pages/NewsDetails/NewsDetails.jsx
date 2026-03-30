import { Link, useLoaderData } from "react-router";
import Header from "../../Layouts/Home/Header";
import RIghtNavbar from "../../Layouts/Layout-Componante/RIghtNavbar/RIghtNavbar";
import { FaArrowLeft } from "react-icons/fa";

export default function NewsDetails() {
  const { data } = useLoaderData();
  const news = data[0];

  return (
    <div className="min-h-screen w-5/6 mx-auto">
      <header>
        <Header></Header>
      </header>
      <main className="md:grid md:grid-cols-12 gap-4">
        <section className="col-span-9">
          <h1 className="font-semibold mb-4">Dragon News</h1>
          <div className="border w-full p-4 space-y-4">
            <img src={news?.image_url} alt="news.image_url" />
            <h1 className="font-bold">{news?.title}</h1>
            <p className="text-gray-500 text-sm">{news?.details}</p>
            <Link to={`/category/${news?.category_id}`}>
              <button className="btn mt-4 rounded bg-red-300 text-white font-bold">
                <FaArrowLeft /> Back to Category
              </button>
            </Link>
          </div>
        </section>
        <aside className="col-span-3">
          <RIghtNavbar />
        </aside>
      </main>
    </div>
  );
}
