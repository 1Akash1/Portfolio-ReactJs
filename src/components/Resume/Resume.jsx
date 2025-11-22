import React from 'react';
import styles from './Resume.module.css';
import RResume from '../../assets/resume.jpg'; // or .pdf if you have one

const Resume = () => {
  return (
    <section id="resume" className={styles.resumeSection}>
      <h1 className={styles.header}>Resume</h1>

      <p className={styles.description}>
        Here’s a quick look at my resume. You can view it below or download it for a detailed overview.
      </p>

      <div className={styles.resumeBlock}>
        <img
          className={styles.resumeImage}
          src={RResume}
          alt="Akash Bhosale Resume"
        />
      </div>

      <div className={styles.buttonContainer}>
        <a
          href={RResume}
          download="Akash_Bhosale_Resume.jpg"
          className={styles.downloadBtn}
        >
          📄 Download Resume
        </a>
      </div>
    </section>
  );
};

export default Resume;
