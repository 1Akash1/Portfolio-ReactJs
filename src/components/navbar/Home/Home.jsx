import React from 'react';
import styles from './Home.module.css';
import ReactLogo from '../../../assets/react.svg';

const Home = () => {
  return (
    <section id="home" className={styles.home}>
      {/* Left Side - Animated Logo */}
      <div className={styles.left}>
        <div className={styles.profilePic}>
          <img
            src={ReactLogo}
            alt="React Logo"
            className={styles.reactLogo}
          />
        </div>
      </div>

      {/* Right Side - Introduction Text */}
      <div className={styles.right}>
        <div className={styles.welcome}>
          <h1 className={styles.welcomeHeader}>Welcome</h1>
          <p className={styles.intro}>👋 Hi, I'm <span className={styles.name}>Akash</span></p>
          <p className={styles.description}>
            Aspiring <span className={styles.highlight}>Software Developer 💻</span> skilled in
            <span className={styles.highlight}> Python</span>, 
            <span className={styles.highlight}> Django</span>, 
            <span className={styles.highlight}> ReactJS</span>, 
            <span className={styles.highlight}> Redux</span>, and 
            <span className={styles.highlight}> SQL</span>.
          </p>
          <p className={styles.description}>
            Passionate about full-stack development and eager to contribute to innovative projects while learning and growing with forward-thinking teams.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Home;
