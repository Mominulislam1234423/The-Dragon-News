import { Outlet } from "react-router";
import Footer from "../Footer/Footer";

export default function Root() {
  return (
    <div>
      <Outlet />
      <Footer />
    </div>
  );
}
