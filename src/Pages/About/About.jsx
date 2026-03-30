import { Link } from "react-router";

export default function About() {
  return (
    <div className="flex flex-col justify-center items-center gap-4 min-h-screen">
      <h3>About section is not pound</h3>
      <button className="btn px-4">
        <Link to="/">back</Link>
      </button>
    </div>
  );
}
