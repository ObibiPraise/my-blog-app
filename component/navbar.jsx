import react from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center -my-5 ">
      <div className="navbar-logo mt-1">
        <h1>
          <b>PraiseBlog</b>
        </h1>
        <p className="" style={{ fontSize: "10px" }}>
          Share ideas, inspire Minds
        </p>
      </div>
      <div className="navbar-links flex gap-3 my-3">
        <h1 className="underline">
          <b>
            <Link to="/">Home</Link>
          </b>
        </h1>
        <h1>
          <b>
            <Link to="Blog">Blogs</Link>
          </b>
        </h1>
        <h1>
          <b>
            <Link to="/About">About</Link>
          </b>
        </h1>
        <h1>
          <b>
            <Link to="/Contact">Contact</Link>
          </b>
        </h1>
      </div>
      <div className="navbar-signin flex gap-3">
        <button
          className="border border-[#54656F] cursor-pointer rounded"
          style={{ margin: "25px 0px", padding: "0px 17px" }}
        >
          <Link to="/Sign-in">Sign-up</Link>
        </button>
        <button
          className="bg-[#6666f1] text-white cursor-pointer rounded"
          style={{ margin: "25px 10px 25px 0px", padding: "0px 17px" }}
        >
          <Link to="/Log-in">Log-In</Link>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
