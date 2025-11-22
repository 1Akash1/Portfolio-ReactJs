import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import ReactLogo from '../../assets/react.svg';

const Navbar = () => {
  // State for selected tab
  const [selectedTab, setSelectedTab] = useState('home');

  // State for hamburger menu toggle
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);

  // State for screen width
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  // ✅ UseEffect for handling resize event safely
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);

      // Auto-close hamburger if resizing to desktop view
      if (window.innerWidth > 981) {
        setIsHamburgerOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup to avoid multiple event listeners
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ✅ Function to change active tab
  const handleChangeTab = (tabName) => {
    setSelectedTab(tabName);
    // Close menu on small screens when link is clicked
    if (screenWidth <= 981) {
      setIsHamburgerOpen(false);
    }
  };

  return (
    <nav className={styles.navbar}>
      {/* Left Section */}
      <div className={styles.leftSideview}>
        <div className={styles.leftNav}>
          <img src={ReactLogo} alt="Logo" className={styles.logoimage} />
          <h1>Mr. Lucifer</h1>
        </div>

        {/* Hamburger Icon (visible only on mobile) */}
        <img
          onClick={() => setIsHamburgerOpen((prev) => !prev)}
          className={styles.hamburgerIcon}
          src="https://cdn-icons-png.flaticon.com/128/14025/14025527.png"
          alt="Menu"
        />
      </div>

      {/* Right Section (Navigation Links) */}
      {(screenWidth > 981 || isHamburgerOpen) && (
        <div className={styles.rightSide}>
          <a
            href="#home"
            onClick={() => handleChangeTab('home')}
            className={`${styles.options} ${
              selectedTab === 'home' ? styles.selectedOption : ''
            }`}
          >
            Home
          </a>

          <a
            href="#about"
            onClick={() => handleChangeTab('about')}
            className={`${styles.options} ${
              selectedTab === 'about' ? styles.selectedOption : ''
            }`}
          >
            About
          </a>

          <a
            href="#skills"
            onClick={() => handleChangeTab('skills')}
            className={`${styles.options} ${
              selectedTab === 'skills' ? styles.selectedOption : ''
            }`}
          >
            Skills
          </a>

          <a
            href="#resume"
            onClick={() => handleChangeTab('resume')}
            className={`${styles.options} ${
              selectedTab === 'resume' ? styles.selectedOption : ''
            }`}
          >
            Resume
          </a>

          <a
            href="#contact"
            onClick={() => handleChangeTab('contact')}
            className={`${styles.options} ${
              selectedTab === 'contact' ? styles.selectedOption : ''
            }`}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
