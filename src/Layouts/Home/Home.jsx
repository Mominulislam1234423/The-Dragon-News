import { Outlet } from "react-router";
import Navbar from "../../Componants/Navbar/Navbar";
import LeftNavbar from "../Layout-Componante/LeftNavbar/LeftNavbar";
import RIghtNavbar from "../Layout-Componante/RIghtNavbar/RIghtNavbar";
import Header from "./Header";
import LatestNews from "./LatestNews";

export default function Home() {
  return (
    <div className="min-h-screen w-5/6 mx-auto">
      <header>
        <Header />
        <LatestNews />
      </header>
      <nav>
        <Navbar />
      </nav>
      <main className=" md:grid md:grid-cols-12  gap-4 ">
        <aside className="col-span-3 ">
          <LeftNavbar />
        </aside>
        <section className="col-span-6">
          <Outlet />
        </section>
        <aside className="col-span-3">
          <RIghtNavbar />
        </aside>
      </main>
    </div>
  );
}
