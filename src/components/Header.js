import React, { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const location = useLocation();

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
          {['/', '/services'].map((path, i) => (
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
            {location.pathname === '/' ? (
              <button
                className="nav-link"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Contact
                <motion.span
                  className="nav-underline"
                  layoutId="nav-underline"
                  style={{ opacity: 0 }}
                  animate={{ opacity: 0 }}
                />
              </button>
            ) : (
              <NavLink
                to="/contact"
                className={({ isActive }) => (isActive ? 'nav-link' : 'nav-link')}
              >
                Contact
                <motion.span
                  className="nav-underline"
                  layoutId="nav-underline"
                  style={{ opacity: 0 }}
                  animate={{ opacity: 0 }}
                />
              </NavLink>
            )}
          </li>
        </ul>
      </nav>
    </motion.header>
  );
};

export default Header;