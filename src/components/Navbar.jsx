import { NavLink } from "react-router-dom";

import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <header className='header'>
      <NavLink to='/'>
        <div className='w-10 h-10 rounded-lg bg-white dark:bg-slate-900/90 border border-gray-200 dark:border-slate-700 flex items-center justify-center font-bold text-black dark:text-white text-sm transition-colors'>
          AK
        </div>
      </NavLink>

      <nav className='flex items-center text-lg sm:gap-7 gap-4 font-medium'>
        <NavLink
          to='/about'
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 dark:text-sky-400"
              : "text-black dark:text-slate-100"
          }
        >
          About
        </NavLink>

        <NavLink
          to='/projects'
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 dark:text-sky-400"
              : "text-black dark:text-slate-100"
          }
        >
          Projects
        </NavLink>

        <a
          href='/Ankit_Kumar_Resume.pdf'
          target='_blank'
          rel='noopener noreferrer'
          className='text-black dark:text-slate-100'
        >
          Resume
        </a>

        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Navbar;