import { useState } from "react";
import Button from "../common/Button/Button";
import { Link } from "react-router-dom";

const LINKS = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Jobs", href: "/#jobs", badge: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent">

      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 sm:px-15 lg:px-12 py-5">

        {/* Logo */}
        <a href="#top" className="flex items-center">
          <img src="/light-mode.png" alt="Logo" className="h-7 sm:h-8 lg:h-9 w-auto object-contain" />
        </a>


        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-12 text-base lg:text-lg">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-3 text-gray-600 text-base font-medium hover:text-blue-600 transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
              {link.badge && (
                <span className="w-5 h-5 rounded-full bg-brand-purple text-white text-xs flex items-center justify-center">
                  2
                </span>
              )}
            </a>
          ))}
        </ul>


        {/* Desktop Button */}
        <Button
          as="a"
          href="#contact"
          variant="dark"
          className="!hidden md:!inline-flex rounded-lg px-6 py-3"
        >
          Contact Us
        </Button>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >

          <span className={`block w-6 h-0.5 bg-brand-dark transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />

          <span className={`block w-6 h-0.5 bg-brand-dark transition-all duration-300 ${open ? "opacity-0" : ""}`} />

          <span className={`block w-6 h-0.5 bg-brand-dark transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />

        </button>

      </nav>
      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden  absolute top-full left-0 w-full bg-white shadow-lg px-5 py-6 flex flex-col items-center gap-10">

          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-3 text-gray-600 text-3xl font-medium hover:text-blue-600 transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
              {link.badge && (
                <span className="w-5 h-5 rounded-full bg-brand-purple text-white text-xs flex items-center justify-center">
                  2
                </span>
              )}
            </a>
          ))}


          <Button
            as="a"
            href="#contact"
            variant="dark"
            className="w-full justify-center rounded-lg py-3 text-xl "
            onClick={() => setOpen(false)}
          >
            Contact Us
          </Button>


        </div>
      )}

    </header>
  );
}