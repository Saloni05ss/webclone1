import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NavMenu = () => {
  const navItems = ["HOME", "ABOUT", "STAY", "EXPERIENCE", "OFFERS", "GALLERY"];
  const [activeItem, setActiveItem] = useState("HOME");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (item: string) => {
    const path = item === "HOME" ? "/" : `/${item.toLowerCase()}`;
    navigate(path);
    setMenuOpen(false); // close menu on mobile
  };

  useEffect(() => {
    // Derive active item from current pathname
    const path = location.pathname.toLowerCase();
    const currentItem = navItems.find(
      (item) => (item === "HOME" && path === "/") || path.includes(item.toLowerCase())
    );
    if (currentItem) {
      setActiveItem(currentItem);
    }
  }, [location.pathname]);

  return (
    <nav className="text-white px-6 py-4">
      <div className="flex items-center justify-center relative">
        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-20">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => handleNavigation(item)}
                className={`relative font-medium transition-all duration-300 pb-2
                  after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[3px]
                  after:transition-all after:duration-300 after:rounded-full
                  ${activeItem === item
                    ? "after:w-full after:bg-sky-400"
                    : "after:w-0 hover:after:w-full after:bg-sky-400"
                  }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="absolute right-0 md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="flex flex-col items-center mt-4 space-y-4 md:hidden font-extrabold">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => handleNavigation(item)}
                className={`relative font-medium transition-all duration-300 pb-2
                  after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-[3px]
                  after:transition-all after:duration-300 after:rounded-full
                  ${activeItem === item
                    ? "after:w-full after:bg-sky-400"
                    : "after:w-0 hover:after:w-full after:bg-sky-400"
                  }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default NavMenu;


