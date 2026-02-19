import { forwardRef } from 'react';
import styles from './CalendarTable.module.css';

const DayRow = forwardRef(function DayRow({ day, isToday }, ref) {
  return (
    <tr ref={ref} className={isToday ? `${styles.row} ${styles.todayRow}` : styles.row}>
      <td className={styles.dayNum}>
        {isToday && <span className={styles.todayDot} aria-label="Today" />}
        {day.ramadanDay}
      </td>
      <td className={styles.dateCell}>{day.displayDate}</td>
      <td className={`${styles.timeCell} ${styles.suhoor}`}>{day.suhoor}</td>
      <td className={`${styles.timeCell} ${styles.iftar}`}>{day.iftar}</td>
    </tr>
  );
});

export default DayRow;
