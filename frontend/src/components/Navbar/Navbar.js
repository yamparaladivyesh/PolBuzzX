import "./Navbar.css";

import { NavLink } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar">

      {/* LOGO */}

      <div className="navbar-logo">

        <img
          src="/Main_Logo.png"
          alt="PolBuzzX"
        />

      </div>

      {/* LINKS */}

      <div className="navbar-links">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/trend-analysis"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Trend Analysis
        </NavLink>

        <NavLink
          to="/candidate-comparison"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Candidate Comparison
        </NavLink>

        <NavLink
          to="/tweet-analysis"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          Tweet Analysis
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;