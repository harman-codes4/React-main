

function Navbar() {
  return (
    <nav className="navbar">
        <h2>Monday Market</h2>

        <div className="links">
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
        </div>

        <button>Login</button>
    </nav>
  )
}

export default Navbar