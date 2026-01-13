import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-logo">TravelTourism</div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/tours">Tours</Link>
        <Link to="/booking">Book</Link>

        {/* RS4 */}
        <Link to="/payment">Payment</Link>

        {/* RS6 / RS10 */}
        <Link to="/status">Status</Link>
        <Link to="/history">History</Link>

        {/* RS11 */}
        <Link to="/notifications">Alerts</Link>

        {/* RS12 */}
        <Link to="/destinations">Destinations</Link>

        {/* RS14 */}
        <Link to="/feedback">Support</Link>

        {/* RS7 / RS13 */}
        <Link to="/admin" className="admin-btn">Admin</Link>
      </nav>
    </header>
  );
}

export default Navbar;
