import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

export default function Register() {
  const { createNewUser, user, setUser, updateUserProfile } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const name = form.get("name");
    if (name.length < 5) {
      setError({ ...error, name: "must be more the 5 charactar long" });
      return;
    }

    const photo = form.get("photo");
    const email = form.get("email");
    const password = form.get("password");

    console.log(name, photo, email, password);

    createNewUser(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        updateUserProfile({ displayName: name, photoURL: photo })
          .then(() => {
            navigate("/");
          })
          .catch((error) => console.log(error));
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
      });
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#F3F3F3]">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 p-10 rounded-none">
        <h2 className="text-2xl font-bold text-center">
          Register Your Account
        </h2>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="form">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Name"
            />
            {error.name && (
              <label className="label text-sm text-red-600">{error.name}</label>
            )}
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              className="input"
              placeholder="Photo URL"
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />

            <button className="btn btn-neutral w-full rounded-none my-4">
              Register
            </button>
          </form>
          <p className="text-center font-semibold">
            Allready Have An Account
            <Link className="text-red-500 ml-1" to="/auth/login">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
