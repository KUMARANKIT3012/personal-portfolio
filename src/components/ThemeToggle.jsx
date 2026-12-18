import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type='button'
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className='group relative w-10 h-10 rounded-full flex items-center justify-center border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500/60'
    >
      <span
        className={`absolute inset-0 rounded-full transition-opacity duration-500 pointer-events-none ${
          isDark
            ? "bg-gradient-to-tr from-indigo-500/20 via-sky-400/15 to-transparent opacity-100"
            : "bg-gradient-to-tr from-amber-400/25 via-orange-300/15 to-transparent opacity-100"
        }`}
      />

      {/* Sun icon */}
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        className={`w-5 h-5 text-amber-500 transition-all duration-500 absolute ${
          isDark
            ? "opacity-0 rotate-90 scale-0"
            : "opacity-100 rotate-0 scale-100 group-hover:rotate-45"
        }`}
      >
        <circle cx='12' cy='12' r='4' fill='currentColor' fillOpacity='0.25' />
        <path d='M12 2v2' />
        <path d='M12 20v2' />
        <path d='m4.93 4.93 1.41 1.41' />
        <path d='m17.66 17.66 1.41 1.41' />
        <path d='M2 12h2' />
        <path d='M20 12h2' />
        <path d='m6.34 17.66-1.41 1.41' />
        <path d='m19.07 4.93-1.41 1.41' />
      </svg>

      {/* Moon & stars icon */}
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        className={`w-5 h-5 text-sky-300 transition-all duration-500 absolute ${
          isDark
            ? "opacity-100 rotate-0 scale-100 group-hover:-rotate-12"
            : "opacity-0 -rotate-90 scale-0"
        }`}
      >
        <path
          d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'
          fill='currentColor'
          fillOpacity='0.25'
        />
        <path d='M19 3v2' />
        <path d='M20 4h-2' />
      </svg>
    </button>
  );
};

export default ThemeToggle;
