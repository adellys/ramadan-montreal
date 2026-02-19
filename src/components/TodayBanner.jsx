import styles from './TodayBanner.module.css';

export default function TodayBanner({ data }) {
  return (
    <div className={styles.banner}>
      <div className={styles.dayLabel}>Day {data.ramadanDay} of Ramadan</div>
      <div className={styles.dateLabel}>{data.displayDate}</div>
      <div className={styles.times}>
        <div className={styles.timeBlock}>
          <span className={styles.timeIcon}>🌙</span>
          <span className={styles.timeTitle}>Suhoor ends</span>
          <span className={styles.timeValue + ' ' + styles.suhoor}>{data.suhoor}</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.timeBlock}>
          <span className={styles.timeIcon}>🌅</span>
          <span className={styles.timeTitle}>Iftar begins</span>
          <span className={styles.timeValue + ' ' + styles.iftar}>{data.iftar}</span>
        </div>
      </div>
    </div>
  );
}
