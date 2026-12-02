
export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Next<span>Bites.</span>
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="#recipes">Recipes</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}
