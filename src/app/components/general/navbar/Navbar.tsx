"use client";
import Link from "next/link";
import Logo from "./Logo";
import { LuMenu, LuX } from "react-icons/lu";
import MobileNav from "./MobileNav";
import { useEffect, useState } from "react";
export const navLinks = [
  { url: "#home", label: "Home" },
  { url: "#services", label: "Services" },
  { url: "#about", label: "About" },
  { url: "#projects", label: "Projects" },
  { url: "#skills", label: "Skills" },
  { url: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);
  const [navBackground, setNavBackground] = useState(false);
  const navClose = () => setNavOpen(false);
  useEffect(() => {
    const handleNavBackground = () => {
      if (window.scrollY >= 90) setNavBackground(true);
      if (window.scrollY < 90) setNavBackground(false);
    };
    window.addEventListener("scroll", handleNavBackground);

    return () => {
      window.removeEventListener("scroll", handleNavBackground);
    };
  }, []);

  return (
    <nav
      className={`h-16 z-50 w-full transition-all fixed ${
        navBackground ? "bg-slate-900 shadow-md" : ""
      }`}
    >
      <div className="flex items-center h-full justify-between mx-auto w-[90%]">
        <Logo />
        <ul className="hidden md:flex gap-6 md:gap-3">
          {navLinks.map((link) => {
            return (
              <Link
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 hover:scale-105"
                href={link.url}
                key={link.url}
              >
                {link.label}
              </Link>
            );
          })}
        </ul>
        <Link
          className="hidden md:flex flex px-6 py-3 items-center justify-between gap-2 text-gray-300 font-medium bg-linear-to-r from-blue-900 to-purple-800 hover:from-blue-800 hover:to-purple-700 rounded-md transition-all duration-300 hover:scale-105"
          href="/download/Kenneth_Ehimen_Izokun_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
         View CV
        </Link>
        <button
          className="flex w-8 h-8 md:hidden cursor-pointer z-100 text-white"
          onClick={() => setNavOpen(!navOpen)}
        >
          {navOpen ? <LuX size={30} /> : <LuMenu size={30} />}
        </button>
        <MobileNav navOpen={navOpen} navClose={navClose} />
      </div>
    </nav>
  );
}
