import React from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <div className={styles.Contact} id="contact">
      <h1 className={styles.Header}>Contact</h1>

      <p className={styles.Description}>
        Feel free to reach out using the form below — I’d love to hear from you!
      </p>

      <form className={styles.Form}>
        <input
          type="text"
          placeholder="Your Name"
          className={styles.Input}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className={styles.Input}
          required
        />
        <textarea
          placeholder="Your Message"
          className={styles.Textarea}
          rows="5"
          required
        ></textarea>
        <button type="submit" className={styles.Button}>
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
