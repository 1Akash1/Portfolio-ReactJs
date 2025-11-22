import React from 'react';
import styles from './Skillcard.module.css';

const Skillcard = ({ header, imgLink, percent }) => {
  return (
    <div className={styles.skillCard}>
      <div className={styles.header}>{header}</div>

      <div className={styles.imageWrapper}>
        <img className={styles.image} src={imgLink} alt={`${header} logo`} />
      </div>

      <div className={styles.progress}>
        <div
          className={styles.progressLine}
          style={{ width: percent }}
        ></div>
      </div>

      <div className={styles.percentText}>{percent}</div>
    </div>
  );
};

export default Skillcard;
