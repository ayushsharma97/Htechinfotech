import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.header
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 140, damping: 20 }}
    >
      <div className="logo">H-Tech Solution</div>
      <nav>
        <ul>
          {['/', '/services', '/contact'].map((path, i) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) => (isActive ? 'active nav-link' : 'nav-link')}
              >
                {path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
                <motion.span
                  className="nav-underline"
                  layoutId="nav-underline"
                  style={{ opacity: 0 }}
                  animate={{ opacity: 0 }}
                />
              </NavLink>
            </li>
          ))}
          <li>
            <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </li>
        </ul>
      </nav>
    </motion.header>
  );
};

export default Header;