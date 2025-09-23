import dayjs from 'dayjs';
import React, { useState } from 'react';
import './DatePicker.scss'; // Importando o SCSS

const DatePicker = ({ minDate, maxDate }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(dayjs().month());
  const [currentYear, setCurrentYear] = useState(dayjs().year());
  const [selectedDay, setSelectedDay] = useState(null); // Estado para o dia selecionado

  const handleDateChange = (day) => {
    const date = dayjs(new Date(currentYear, currentMonth, day));
    setSelectedDate(date.format('DD/MM/YYYY')); // Formato brasileiro
    setSelectedDay(day);
    setIsOpen(false); // Fecha o datepicker após a seleção
  };

  const handleInputChange = (event) => {
    const inputValue = event.target.value;
    setSelectedDate(inputValue);

    if (dayjs(inputValue, 'DD/MM/YYYY', true).isValid()) {
      const date = dayjs(inputValue, 'DD/MM/YYYY');
      setCurrentMonth(date.month());
      setCurrentYear(date.year());
    }
  };

  const handleMonthChange = (event) => {
    setCurrentMonth(parseInt(event.target.value, 10));
  };

  const handleYearChange = (event) => {
    setCurrentYear(parseInt(event.target.value, 10));
  };

  const renderCalendarDays = () => {
    const days = [];
    const totalDays = dayjs(new Date(currentYear, currentMonth + 1, 0)).date();

    for (let day = 1; day <= totalDays; day++) {
      days.push(
        <div
          key={day}
          className={`calendar-day ${selectedDay === day ? 'selected' : ''}`}
          onClick={() => handleDateChange(day)}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  const generateYears = () => {
    const years = [];
    const startYear = minDate ? dayjs(minDate).year() : currentYear - 10;
    const endYear = maxDate ? dayjs(maxDate).year() : currentYear + 10;

    for (let year = startYear; year <= endYear; year++) {
      years.push(year);
    }

    return years;
  };

  return (
    <div className='date-picker-customizado'>
    <div className="datepicker-container">
      <input
        type="text"
        value={selectedDate}
        onChange={handleInputChange}
        onClick={() => setIsOpen(!isOpen)}
        placeholder="DD/MM/YYYY"
      />
      {isOpen && (
        <div className="datepicker">
          <div className="calendar-header">
            <select value={currentMonth} onChange={handleMonthChange}>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={i}>
                  {dayjs().month(i).format('MMMM')}
                </option>
              ))}
            </select>
            <select value={currentYear} onChange={handleYearChange}>
              {generateYears().map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="calendar-grid">
            {renderCalendarDays()}
          </div>
        </div>
      )}
    </div>
  </div>
  );
};

export default DatePicker;
