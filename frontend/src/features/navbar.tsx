import { ModeToggle } from "@/components/ui/mode-toggle";
import { Menu, User, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate=useNavigate()

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-blue-300 border-b border-blue-400 dark:bg-slate-900 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-gray-900 dark:text-white">
          <span className="text-blue-600 dark:text-blue-400">Ai</span>shaline
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-gray-900 dark:text-gray-300">
          <Link
            to="/"
            className="hover:text-blue-700 dark:hover:text-white transition-colors"
          >
            Home
          </Link>
          <Link
            to="/features"
            className="hover:text-blue-700 dark:hover:text-white transition-colors"
          >
            Features
          </Link>
          <Link
            to="/pricing"
            className="hover:text-blue-700 dark:hover:text-white transition-colors"
          >
            Pricing
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          <ModeToggle />
          <button className="p-2 rounded-full hover:bg-blue-200 dark:hover:bg-slate-800 transition"  onClick={()=>navigate('/signup')}>
            <User size={20} className="text-gray-900 dark:text-gray-300" />
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-blue-200 dark:hover:bg-slate-800 transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X size={24} className="text-gray-900 dark:text-gray-300" />
            ) : (
              <Menu size={24} className="text-gray-900 dark:text-gray-300" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-300 dark:bg-slate-900 py-6 space-y-4 px-6 text-gray-900 dark:text-gray-300">
          <Link
            to="/"
            className="block hover:text-blue-700 dark:hover:text-white transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/features"
            className="block hover:text-blue-700 dark:hover:text-white transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Features
          </Link>
          <Link
            to="/pricing"
            className="block hover:text-blue-700 dark:hover:text-white transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Pricing
          </Link>
        </div>
      )}
    </nav>
  );
}
