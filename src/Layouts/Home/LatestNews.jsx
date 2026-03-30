import Marquee from "react-fast-marquee";

export default function LatestNews() {
  return (
    <div className=" bg-gray-200 px-4 py-2 my-2 font-bold flex gap-2">
      <span className="bg-red-500 py-1 px-4 text-white">Latest</span>
      <Marquee>
        Match Higlights: Germany vs Spain - as it happend ! Match Highlights:
        Germany vs Spain as...{" "}
      </Marquee>
    </div>
  );
}
