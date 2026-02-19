import styles from './MethodSelector.module.css';

const METHODS = [
  { value: 'NorthAmerica', label: 'ISNA / North America (Fajr 15°, Isha 15°)' },
  { value: 'MoonsightingCommittee', label: 'Moonsighting Committee (Fajr 18°, Isha 18°)' },
  { value: 'MuslimWorldLeague', label: 'Muslim World League (Fajr 18°, Isha 17°)' },
];

export default function MethodSelector({ method, onChange }) {
  return (
    <div className={styles.wrap}>
      <label className={styles.label} htmlFor="calc-method">
        Calculation Method
      </label>
      <select
        id="calc-method"
        className={styles.select}
        value={method}
        onChange={(e) => onChange(e.target.value)}
      >
        {METHODS.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>
    </div>
  );
}
