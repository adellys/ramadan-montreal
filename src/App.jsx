import { useState, useMemo } from 'react';
import { getRamadanCalendar, getTodayRamadanDay } from './utils/prayerTimes';
import Header from './components/Header';
import TodayBanner from './components/TodayBanner';
import MethodSelector from './components/MethodSelector';
import CalendarTable from './components/CalendarTable';
import Footer from './components/Footer';
import './index.css';

export default function App() {
  const [method, setMethod] = useState('NorthAmerica');

  const calendarData = useMemo(() => getRamadanCalendar(method), [method]);
  const todayDay = getTodayRamadanDay();
  const todayData = todayDay ? calendarData[todayDay - 1] : null;

  return (
    <div>
      <Header />
      {todayData && <TodayBanner data={todayData} />}
      <MethodSelector method={method} onChange={setMethod} />
      <CalendarTable data={calendarData} todayDay={todayDay} />
      <Footer />
    </div>
  );
}
