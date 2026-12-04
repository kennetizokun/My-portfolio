import Link from "next/link";
import { navLinks } from "./Navbar";


interface MobileNavProps {
  navOpen: boolean;
  navClose: ()=> void;
}

export default function MobileNav({ navOpen, navClose }: MobileNavProps) {
  const showMobileNav = navOpen ? "translate-x-0" : "translate-x-[100%]";
  return (
    <>
      {/* insetbackground */}
      <div
        className={`fixed inset-0 z-50 opacity-30 w-full transform right-0 bg-black h-screen transition-all duration-500 ${showMobileNav} md:hidden`}
      ></div>

      {/* navlink */}
      <ul
        className={` fixed flex items-center justify-center text-white flex-col h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-slate-800/95 space-y-1 z-80 right-0 top-0 ${showMobileNav} md:hidden`}
      >
        {navLinks.map((link) => {
          return (
            <li key={link.url}>
              <Link
                href={link.url}
                onClick={navClose}
                className="flex items-center justify-center text-lg py-4 px-6 rounded-lg hover:bg-slate-700/50 hover:text-cyan-400 w-full text-center border-b border-slate-700/30 transition-all"
              >
                {link.label}
              </Link>
            </li>
          );
        })}

        <Link
          className=" md:hidden flex px-6 py-3 items-center justify-between gap-2 text-gray-300 font-medium bg-linear-to-r from-blue-900 to-purple-800 hover:from-blue-800 hover:to-purple-700 rounded-md transition-all duration-300 hover:scale-105"
          href="/download/Kenneth_Ehimen_Izokun_CV.pdf"
          onClick={navClose}
          target="_blank"
          rel="noopener noreferrer"
        >
          View CV
        </Link>
      </ul>
    </>
  );
}
