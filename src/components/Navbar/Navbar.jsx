import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">web lab.</div>

      {/* Menu */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>About</li>
        <li>Subscribe</li>
        <li>Contact</li>
      </ul>

      {/* Button */}
      <button className="contact-btn">Contact us</button>
    </nav>
  );
};

export default Navbar;
