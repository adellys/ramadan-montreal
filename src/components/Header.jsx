import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.iconWrap}>
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="28" cy="28" r="27" stroke="#d4a017" strokeWidth="2" fill="none" opacity="0.15" />
          <path
            d="M38 28c0 8.284-6.716 15-15 15a15 15 0 01-5-1c3.284 1.657 7.07 2 10.5 0C35.284 39.5 39 34.5 39 28s-3.716-11.5-10.5-14c3.5 0 7 1.5 9.5 4.5A14.94 14.94 0 0138 28z"
            fill="#d4a017"
          />
        </svg>
      </div>
      <h1 className={styles.title}>Ramadan 1447 AH</h1>
      <p className={styles.subtitle}>Montreal, Quebec, Canada</p>
      <p className={styles.dates}>February 18 – March 19, 2026</p>
    </header>
  );
}
