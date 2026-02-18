
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Fish, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, isDarkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-[#003366] dark:bg-[#020617] text-white sticky top-0 z-50 shadow-xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <Fish className="w-10 h-10 text-[#FFD700]" />
            <span className="text-2xl font-bold tracking-tighter font-poppins">MVS AQUA</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 font-montserrat text-sm font-semibold uppercase tracking-wider">
            <Link to="/" className="hover:text-[#FFD700] transition-colors">Home</Link>
            <Link to="/shop" className="hover:text-[#FFD700] transition-colors">Shop</Link>
            <Link to="/about" className="hover:text-[#FFD700] transition-colors">About</Link>
            <Link to="/contact" className="hover:text-[#FFD700] transition-colors">Contact</Link>
            
            <div className="flex items-center space-x-6 border-l border-white/20 pl-6">
              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-[#FFD700]" /> : <Moon className="w-5 h-5" />}
              </button>

              <Link to="/cart" className="relative group">
                <ShoppingCart className="w-6 h-6 group-hover:text-[#FFD700] transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#FFD700] text-[#003366] text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#003366]">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link to="/admin" className="group">
                <User className="w-6 h-6 group-hover:text-[#FFD700] transition-colors" />
              </Link>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center space-x-4">
             <button 
                onClick={toggleDarkMode}
                className="p-2 rounded-xl"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun className="w-6 h-6 text-[#FFD700]" /> : <Moon className="w-6 h-6" />}
              </button>
             <Link to="/cart" className="relative">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#FFD700] text-[#003366] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#002244] dark:bg-[#020617] px-4 pt-2 pb-6 space-y-4 animate-in slide-in-from-top duration-300">
          <Link to="/" className="block py-2 text-lg font-medium" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/shop" className="block py-2 text-lg font-medium" onClick={() => setIsOpen(false)}>Shop</Link>
          <Link to="/about" className="block py-2 text-lg font-medium" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" className="block py-2 text-lg font-medium" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link to="/admin" className="block py-2 text-lg font-medium" onClick={() => setIsOpen(false)}>Admin Console</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
