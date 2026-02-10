import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="logo" to="/">
        🎬 Movie Explorer
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
      </div>
    </nav>
  );
}

export default Navbar;
