import { Menu } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Vision", href: "#our-vision" },
  { label: "Services", href: "#services" },
  { label: "Technology", href: "#technology" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/95 backdrop-blur-md shadow-lg" : "bg-black"
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-14 lg:h-18">
          {/* Center nav (desktop) */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNav(link.href)}
                data-ocid={`nav.${link.label.toLowerCase().replace(" ", "-")}.link`}
                className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors rounded-md hover:bg-white/10"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              data-ocid="nav.contact.button"
              className="ml-2 px-5 py-2 text-sm font-semibold border border-brand-orange text-brand-orange rounded-full hover:bg-brand-orange hover:text-white transition-all"
            >
              Contact Us
            </button>
          </nav>

          {/* Mobile hamburger */}
          <div className="lg:hidden w-full flex items-center justify-between">
            <span className="text-white text-xs font-semibold tracking-widest opacity-60">
              padma online group
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              data-ocid="nav.menu.toggle"
              className="p-2 text-white rounded-md hover:bg-white/10"
              aria-label="Toggle menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-black border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  data-ocid={`nav.mobile.${link.label.toLowerCase().replace(" ", "-")}.link`}
                  className="w-full text-left px-4 py-3 text-sm font-medium text-white/80 hover:text-white rounded-md hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
