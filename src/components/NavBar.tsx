import { Close, TableOfContents } from "@carbon/icons-react";
import { useEffect, useState, type FC } from "react";
import { Link, useLocation } from "react-router-dom";

const NavBar: FC = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScrollY && currentScroll > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(currentScroll);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const isTransparent = location.pathname === "/booking";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div
        className={`w-full rounded-b-3xl max-w-[1200px] mx-auto flex justify-between items-center py-6 px-4 lg:px-10 ${
          isTransparent
            ? "bg-bgGreen3 max-w-[1280px] md:pb-20 pb-24 rounded-b-none "
            : "bg-bgGreen1"
        }`}
      >
        <Link className="font-medium text-lg text-bgGreen2 " to="/">
          Noble Finances
        </Link>

        <div className="hidden md:flex items-center gap-5">
          <Link
            className="font-medium text-textGreen1 hover:text-textGreen3"
            to="/service"
          >
            Services
          </Link>
          <Link
            className="text-accentGrey hover:text-bgGreen2 hover:bg-white transition-colors duration-300 ease-in-out text-label1 rounded-[50px] bg-bgGreen2 px-5 py-2 font-medium"
            to="/booking"
          >
            Book an appointment
          </Link>
        </div>

        <button
          className="text-bgGreen2 md:hidden"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <Close size={28} /> : <TableOfContents size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white/70">
          <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center gap-4 py-4 px-4">
            <Link
              className="font-medium w-full text-center text-bgGreen2"
              to="/service"
              onClick={closeMenu}
            >
              Services
            </Link>
            <Link
              className="text-accentGrey hover:text-bgGreen2 hover:bg-bgGreen1 transition-colors duration-300 ease-in-out text-label1 rounded-[50px] bg-bgGreen2 px-5 py-2 font-medium w-full text-center"
              to="/booking"
              onClick={closeMenu}
            >
              Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
