import { useContext } from "react";
import { Link, NavLink } from "react-router";
import userIcon from "../../Assets/user.png";
import { AuthContext } from "../../Provider/AuthProvider";

const links = (
  <>
    <li>
      <NavLink to="/">Home</NavLink>
    </li>
    <li>
      <NavLink to="/about">About</NavLink>
    </li>
  </>
);
export default function Navbar() {
  const { user, logOut } = useContext(AuthContext);
  return (
    <div className="flex justify-between items-center my-4">
      <div>{user && user.name}</div>
      <div className="flex gap-4 list-none text-sm font-bold curser">
        {links}
      </div>
      <div className="flex gap-2 h-8">
        {user && user?.email ? (
          <div>
            <img className="w-10 rounded-full" src={user?.photoURL} alt="" />
            <p>{user.displayName}</p>
          </div>
        ) : (
          <img src={userIcon} alt="userIcon" />
        )}

        {user && user?.email ? (
          <button
            onClick={logOut}
            className="btn btn-sm btn-neutral rounded-none"
          >
            Logout
          </button>
        ) : (
          <Link to="/auth/login">
            <button className="btn btn-sm btn-neutral rounded-none ">
              Login
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}
