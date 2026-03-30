import {
  FaFacebook,
  FaGithub,
  FaGoogle,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

export default function RIghtNavbar() {
  return (
    <div>
      <div>
        <h3 className="font-bold mb-4">Login With</h3>
        <button className="btn btn-sm rounded btn-outline w-full">
          <FaGoogle /> Login with Google
        </button>
        <button className="btn btn-sm rounded btn-outline mt-2 w-full">
          <FaGithub /> Login with Github
        </button>
      </div>
      <div>
        <h1 className="my-4 font-bold">Find us on</h1>
        <div className="join join-vertical flex rounded">
          <button className="btn join-item btn-outline justify-start">
            <FaFacebook /> Facebook
          </button>
          <button className="btn join-item btn-outline justify-start">
            <FaTwitter /> Twitter
          </button>
          <button className="btn join-item btn-outline justify-start">
            <FaInstagram /> Instagram
          </button>
        </div>
      </div>
    </div>
  );
}
