import logo from "../../Assets/logo.png";
import moment from "moment";

export default function Header() {
  return (
    <div className="text-center space-y-4 mt-8">
      <div className="flex justify-center">
        {" "}
        <img src={logo} alt="logo" />
      </div>
      <p className="text-gray-500">Journalism Without Fear or Favour</p>
      <h3 className="font-bold">
        {moment().format("dddd, MMMM Do YYYY, h:mm:ss a")}
      </h3>
    </div>
  );
}
