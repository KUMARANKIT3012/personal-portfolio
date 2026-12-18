import { Link } from "react-router-dom";

import { socialLinks } from "../constants";

const Footer = () => {
  return (
    <footer className='footer font-poppins'>
      <hr className='border-slate-200 dark:border-slate-800' />

      <div className='footer-container'>
        <p className='text-slate-700 dark:text-slate-300'>
          © 2026 <strong>Ankit Kumar</strong>. All rights reserved.
        </p>

        <div className='flex gap-3 justify-center items-center'>
          {socialLinks.map((link) => {
            const isMonochrome =
              link.name === "GitHub" || link.name === "LeetCode";

            return (
              <Link key={link.name} to={link.link} target='_blank'>
                <img
                  src={link.iconUrl}
                  alt={link.name}
                  className={`w-6 h-6 object-contain transition-transform duration-200 hover:scale-110 ${
                    isMonochrome ? "dark:invert" : ""
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;