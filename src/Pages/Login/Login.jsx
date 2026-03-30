import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { useLocation } from "react-router";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

export default function Login() {
  const { userLogin, setUser } = useContext(AuthContext);
  const [error, setError] = useState({});
  const location = useLocation();
  const Navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    console.log({ email, password });
    userLogin(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        Navigate(location?.state ? location.state : "/");
      })
      .catch((err) => {
        setError({ ...error, login: err.code });
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#F3F3F3]">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 p-10 rounded-none">
        <h2 className="text-2xl font-bold text-center">Login Your Account</h2>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="form">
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
            <div>
              {error.login && (
                <label className="label text-sm text-red-600">
                  {error.login}
                </label>
              )}
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral w-full rounded-none my-4">
              Login
            </button>
          </form>
          <p className="text-center font-semibold">
            Dont't Have An Account ?{" "}
            <Link className="text-red-500" to="/auth/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
