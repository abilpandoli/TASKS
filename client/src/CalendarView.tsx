import React, { useState } from 'react';

interface CalendarDay {
  date: Date;
  tasks: any[];
  isToday: boolean;
  isSelected: boolean;
}

interface CalendarViewProps {
  tasks: any[];
  onSelectDate: (date: Date) => void;
  selectedDate: Date;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks, onSelectDate, selectedDate }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      if (!task.deadline) return false;
      const taskDate = new Date(task.deadline);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === date.getTime();
    });
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(selectedDate);
    const firstDay = getFirstDayOfMonth(selectedDate);
    const days: CalendarDay[] = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push({
        date: new Date(0), // Use epoch date to mark empty cells
        tasks: [],
        isToday: false,
        isSelected: false,
      });
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day);
      const isToday = date.getTime() === today.getTime();
      const isSelected = date.getTime() === selectedDate.getTime();
      const dayTasks = getTasksForDate(date);

      days.push({
        date,
        tasks: dayTasks,
        isToday,
        isSelected,
      });
    }

    return days;
  };

  const monthYear = selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const days = generateCalendarDays();

  const handlePrevMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() - 1);
    onSelectDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() + 1);
    onSelectDate(newDate);
  };

  const handleToday = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    onSelectDate(today);
  };

  return (
    <div className="calendar-container">
      <div className="calendar-controls">
        <button onClick={handlePrevMonth} className="calendar-nav-btn" title="Previous month">
          ❮ Prev
        </button>
        <h2 className="calendar-title">{monthYear}</h2>
        <button onClick={handleNextMonth} className="calendar-nav-btn" title="Next month">
          Next ❯
        </button>
        <button onClick={handleToday} className="calendar-today-btn" title="Go to today">
          📅 Today
        </button>
      </div>

      <div className="calendar-weekday-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="weekday-header">{day}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {days.map((day, idx) => {
          const isEmpty = day.date.getTime() === 0;
          return (
            <div
              key={idx}
              className={`calendar-day ${isEmpty ? 'empty' : ''} ${day.isToday ? 'today' : ''} ${day.isSelected ? 'selected' : ''}`}
              onClick={() => !isEmpty && onSelectDate(day.date)}
            >
              {!isEmpty && (
                <>
                  <div className="day-number">{day.date.getDate()}</div>
                  <div className="day-tasks">
                    {day.tasks.length > 0 && (
                      <>
                        <div className="task-count">{day.tasks.length} task{day.tasks.length !== 1 ? 's' : ''}</div>
                        <div className="task-preview">
                          {day.tasks.slice(0, 2).map(task => (
                            <div key={task.id} className={`task-dot priority-${task.priority || 'medium'}`} title={task.title} />
                          ))}
                          {day.tasks.length > 2 && <span className="more-tasks">+{day.tasks.length - 2}</span>}
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="weekday">{day}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {days.map((day, idx) => {
          const isEmpty = day.date.getTime() === 0;
          return (
            <div
              key={idx}
              className={`calendar-day ${day.isToday ? 'today' : ''} ${day.isSelected ? 'selected' : ''} ${isEmpty ? 'other-month' : ''}`}
              onClick={() => !isEmpty && onSelectDate(day.date)}
            >
              {!isEmpty && (
                <>
                  <div className="calendar-date">{day.date.getDate()}</div>
                  <div className="calendar-tasks">
                    {day.tasks.length > 0 && (
                      <>
                        {day.tasks.slice(0, 3).map((task, i) => (
                          <div
                            key={i}
                            className={`task-dot ${task.priority || 'medium'}`}
                            title={task.title}
                          />
                        ))}
                        {day.tasks.length > 3 && <span className="more-tasks">+{day.tasks.length - 3}</span>}
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
