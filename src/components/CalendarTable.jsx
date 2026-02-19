import { useEffect, useRef } from 'react';
import DayRow from './DayRow';
import styles from './CalendarTable.module.css';

export default function CalendarTable({ data, todayDay }) {
  const todayRef = useRef(null);

  useEffect(() => {
    if (todayRef.current) {
      todayRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Day</th>
            <th className={styles.th}>Date</th>
            <th className={styles.th}>
              <span className={styles.suhoorHead}>Suhoor</span>
              <span className={styles.headSub}> (Fajr)</span>
            </th>
            <th className={styles.th}>
              <span className={styles.iftarHead}>Iftar</span>
              <span className={styles.headSub}> (Maghrib)</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((day) => {
            const isToday = day.ramadanDay === todayDay;
            return (
              <DayRow
                key={day.isoDate}
                day={day}
                isToday={isToday}
                ref={isToday ? todayRef : null}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
