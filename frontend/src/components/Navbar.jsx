import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded bg-red-600 font-black text-white shadow-glow">
            M
          </span>
          <span className="text-lg font-bold tracking-wide text-white">MovieMind</span>
        </Link>

        <div className="flex items-center gap-4 text-sm font-medium text-slate-300">
          <NavLink to="/" className={({ isActive }) => (isActive ? "text-white" : "hover:text-white")}>
            Home
          </NavLink>
          <a href="#trending" className="hover:text-white">
            Trending
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
