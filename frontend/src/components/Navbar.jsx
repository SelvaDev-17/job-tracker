import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "../services/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">Job Analyzer</h2>
      </div>

      <div className="navbar-right">
        {loggedIn && (
          <>
            <Link className="nav-link" to="/">
              Dashboard
            </Link>
            <Link className="nav-link" to="/jobs">
              Jobs
            </Link>

            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {!loggedIn && (
          <>
            <Link className="nav-link" to="/login">
              Login
            </Link>
            <Link className="nav-link" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
