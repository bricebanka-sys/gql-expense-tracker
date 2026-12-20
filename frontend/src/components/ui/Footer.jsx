import { Link } from "react-router-dom";
import { FaGithub, FaFacebook, FaInstagram, FaTiktok, FaGlobe } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full overflow-x-hidden border-t border-gray-800 bg-black/70 backdrop-blur-sm text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 grid grid-cols-1 md:grid-cols-3 items-center gap-4 md:gap-6">
        <div className="min-w-0 text-xs sm:text-sm text-center md:text-left leading-relaxed">
          <span className="font-semibold whitespace-nowrap">
            <span className="bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
              Expense Tracker
            </span>{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              GQL
            </span>
          </span>
          <span className="mx-2 text-gray-600" aria-hidden="true">
            •
          </span>
          <span className="break-words">
            © {currentYear} Mesmin vision D. S.
          </span>
        </div>

        <nav
          aria-label="Navigation du pied de page"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6 text-xs sm:text-sm"
        >
          <Link
            to="/"
            className="py-1 px-1 hover:text-white transition-colors whitespace-nowrap"
          >
            Home
          </Link>
          <Link
            to="/login"
            className="py-1 px-1 hover:text-white transition-colors whitespace-nowrap"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="py-1 px-1 hover:text-white transition-colors whitespace-nowrap"
          >
            Sign Up
          </Link>
        </nav>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 sm:gap-3 md:gap-4 text-lg">
          <a
            href="https://github.com/bricebanka-sys"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-800/70 hover:text-white transition-colors"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.facebook.com/mesminvisiondigitalservices"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-800/70 hover:text-white transition-colors"
          >
            <FaFacebook />
          </a>
          <a
            href="https://www.instagram.com/mesmin639"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-800/70 hover:text-white transition-colors"
          >
            <FaInstagram />
          </a>
          <a
            href="https://tiktok.com/@mesminvision.digital"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-800/70 hover:text-white transition-colors"
          >
            <FaTiktok />
          </a>
          <a
            href="https://mesminvisionds.de"
            target="_blank"
            rel="noreferrer"
            aria-label="Site web Mesma Vision DS"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-800/70 hover:text-white transition-colors"
          >
            <FaGlobe />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;