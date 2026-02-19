import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.attribution}>
        Times calculated using the{' '}
        <a
          href="https://github.com/batoulapps/adhan-js"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          adhan
        </a>{' '}
        library for Montreal, QC (45.5017°N, 73.5673°W).
      </p>
      <p className={styles.note}>
        Suhoor = last time to eat (Fajr). Iftar = time to break fast (Maghrib).
        Times are approximate — verify with your local mosque.
      </p>
      <p className={styles.ramadan}>Ramadan Mubarak ✦</p>
    </footer>
  );
}
