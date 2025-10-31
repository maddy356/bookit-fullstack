import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">BookIt</Link>
        <nav className="flex gap-4 text-sm">
          <NavLink to="/" className={({isActive}) => isActive ? "font-semibold" : ""}>Home</NavLink>
          <NavLink to="/checkout" className={({isActive}) => isActive ? "font-semibold" : ""}>Checkout</NavLink>
        </nav>
      </div>
    </header>
  );
}
