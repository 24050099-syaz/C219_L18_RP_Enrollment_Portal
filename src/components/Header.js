import { Link, NavLink } from "react-router-dom";
import logo from "../assets/rp-logo.jpg"; 

export default function Header() {
  const getClass = ({ isActive }) => (isActive ? "nav-active" : "nav-link");

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/">
          <img src={logo} alt="RP Logo" className="logo" />
        </Link>
        <nav>
          <NavLink to="/" className={getClass}>Home</NavLink>
          <NavLink to="/diplomas" className={getClass}>Diplomas</NavLink>
          <NavLink to="/register" className={getClass}>Register</NavLink>
          <NavLink to="/faq" className={getClass}>FAQ</NavLink>
        </nav>
      </div>
    </header>
  );
}