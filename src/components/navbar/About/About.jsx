import React from 'react';
import styles from './About.module.css';
import faceimage from '../../../assets/freepng.png';

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.left}>
        <h1 className={styles.header}>About Me</h1>
        <p className={styles.para}>
          Hello! I’m <span className={styles.highlight}>Akash Sanjay Bhosale</span>, a passionate 
          <span className={styles.highlight}> Software Developer</span> from Baramati, Maharashtra, India.
        </p>
        <p className={styles.para}>
          I enjoy building modern, scalable, and user-friendly web applications using technologies like 
          <span className={styles.highlight}> React</span>, <span className={styles.highlight}>Django</span>, and <span className={styles.highlight}>MongoDB</span>.
        </p>
        <p className={styles.para}>
          I’m always eager to learn, explore new frameworks, and solve real-world problems through technology.
        </p>
      </div>

      <div className={styles.right}>
        <img src={faceimage} alt="Akash Sanjay Bhosale" className={styles.image} />
      </div>
    </section>
  );
};

export default About;
