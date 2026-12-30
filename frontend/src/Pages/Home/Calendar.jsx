import { useState } from "react";
import { useUserInfo } from "../../Context/UserInfoContext";
import "./CSS/Calendar.css";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Chevron = ({ dir }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
  </svg>
);

const Calendar = () => {
  const { timeZone } = useUserInfo();

  
  const today = new Date(new Date().toLocaleString("en-US", { timeZone }));

  const [view, setView] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });

  const changeMonth = (delta) => {
    setView(({ year, month }) => {
      const d = new Date(year, month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const goToday = () =>
    setView({ year: today.getFullYear(), month: today.getMonth() });

  const { year, month } = view;
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  
  const cells = [
    ...Array.from({ length: firstWeekday }, (_, i) => ({
      day: prevMonthDays - firstWeekday + 1 + i,
      outside: true,
    })),
    ...Array.from({ length: daysInMonth }, (_, i) => ({ day: i + 1, outside: false })),
  ];
  let next = 1;
  while (cells.length % 7 !== 0) cells.push({ day: next++, outside: true });

  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const monthName = new Date(year, month, 1).toLocaleDateString("en-US", { month: "long" });

  return (
    <section className="calendar">
      <div className="calendar-card">
        <div className="calendar-top">
          <h2 className="calendar-title">
            {monthName} <span>{year}</span>
          </h2>
          <div className="calendar-nav">
            <button type="button" className="calendar-today-btn" onClick={goToday}>
              Today
            </button>
            <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">
              <Chevron dir="left" />
            </button>
            <button type="button" onClick={() => changeMonth(1)} aria-label="Next month">
              <Chevron dir="right" />
            </button>
          </div>
        </div>

        <div className="calendar-grid calendar-weekdays">
          {WEEKDAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        <div className="calendar-grid">
          {cells.map(({ day, outside }, i) => {
            const weekend = i % 7 === 0 || i % 7 === 6;
            const classes = [
              "calendar-day",
              outside && "calendar-day--outside",
              weekend && "calendar-day--weekend",
              !outside && isToday(day) && "calendar-day--today",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <span key={i} className={classes}>
                <b>{day}</b>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Calendar;