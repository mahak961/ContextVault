import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <h2 className="logo">ContextVault</h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Library</a>
        <a href="#">About</a>
      </div>
    </nav>
  );
}

export default Navbar;