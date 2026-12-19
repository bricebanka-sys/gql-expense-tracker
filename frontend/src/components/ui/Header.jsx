import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="w-full px-4 pt-8 pb-6 sm:pt-10 md:pt-12 mb-6 md:mb-10">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Titre principal cliquable, fluide et responsive */}
        <h1 className="relative z-50 text-center font-extrabold tracking-tight text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl select-none">
          <Link
            to="/"
            className="inline-flex items-baseline gap-1.5 sm:gap-2 transition-opacity duration-200 hover:opacity-90"
          >
            <span className="bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
              Expense Tracker 
            </span>
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              GQL
            </span>
          </Link>
        </h1>

        {/* Lignes lumineuses en dégradé (visibles et adaptées sur mobile, tablette et desktop) */}
        <div className="relative mt-4 w-full max-w-[260px] sm:max-w-sm md:max-w-md lg:max-w-lg h-2 mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-full h-[2px] bg-gradient-to-r from-transparent via-teal-500/80 to-transparent blur-sm" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-1/2 h-[4px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-sm" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-1/3 h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent" />
        </div>
      </div>
    </header>
  );
};

export default Header;