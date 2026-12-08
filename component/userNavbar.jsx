import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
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

      <div>
        <Link to="/my-blogs" className="nav-link">
          My Blogs
        </Link>
        <button onClick={() => navigate("/create")} className="create-btn">
          + Create Blog
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
