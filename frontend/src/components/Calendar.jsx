
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Circle,
  AlertCircle
} from "lucide-react";

import "./Calendar.css";

function Calendar({ tasks, onEditTask }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  // Nombre de jours dans le mois
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Décalage pour commencer la semaine par Monday
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;

  const calendarDays = useMemo(() => {
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    return days;
  }, [firstDay, daysInMonth]);

  // Convertir une date en YYYY-MM-DD
  const formatDate = (day) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");

    return `${year}-${m}-${d}`;
  };

  // Récupérer les tâches d'une journée
  const getTasksForDay = (day) => {
    if (!day) return [];

    const date = formatDate(day);

    return tasks.filter(
      (task) => task.due_date?.slice(0, 10) === date
    );
  };

  // Navigation entre les mois
  const changeMonth = (direction) => {
    setCurrentDate(
      new Date(year, month + direction, 1)
    );
    setSelectedDate(null);
  };

  const selectedTasks = selectedDate
    ? tasks.filter(
        (task) => task.due_date?.slice(0, 10) === selectedDate
      )
    : [];

  const getStatusIcon = (status) => {
    switch (status) {
      case "DONE":
        return <CheckCircle2 size={15} />;
      case "IN_PROGRESS":
        return <Clock3 size={15} />;
      default:
        return <Circle size={15} />;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "DONE":
        return "Completed";
      case "IN_PROGRESS":
        return "In Progress";
      default:
        return "To Do";
    }
  };

  return (
    <div className="calendar-page">

      <div className="calendar-top">
        <div>
          <h2>Task Calendar</h2>
          <p>Organize and track your tasks by date.</p>
        </div>

        <div className="calendar-navigation">
          <button onClick={() => changeMonth(-1)}>
            <ChevronLeft size={18} />
          </button>

          <h3>{monthName}</h3>

          <button onClick={() => changeMonth(1)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="calendar-layout">

        <div className="calendar-card">

          <div className="calendar-weekdays">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day) => (
                <div key={day}>{day}</div>
              )
            )}
          </div>

          <div className="calendar-grid">
            {calendarDays.map((day, index) => {
              const dayTasks = getTasksForDay(day);
              const date = day ? formatDate(day) : null;

              return (
                <div
                  key={index}
                  className={`calendar-day ${
                    selectedDate === date ? "selected" : ""
                  } ${!day ? "empty-day" : ""}`}
                  onClick={() => day && setSelectedDate(date)}
                >
                  {day && (
                    <>
                      <span className="day-number">{day}</span>

                      {dayTasks.length > 0 && (
                        <div className="day-task-info">
                          <span className="task-count">
                            {dayTasks.length} task
                            {dayTasks.length > 1 ? "s" : ""}
                          </span>

                          <div className="task-dots">
                            {dayTasks.slice(0, 4).map((task) => (
                              <span
                                key={task.id}
                                className={`task-dot ${task.status.toLowerCase()}`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="calendar-legend">
            <span><i className="todo-dot" /> To Do</span>
            <span><i className="progress-dot" /> In Progress</span>
            <span><i className="done-dot" /> Completed</span>
          </div>

        </div>

        <div className="selected-day-card">
          <div className="selected-day-header">
            <CalendarDays size={20} />
            <div>
              <h3>Daily Tasks</h3>
              <p>
                {selectedDate
                  ? new Date(
                      Number(selectedDate.slice(0, 4)),
                      Number(selectedDate.slice(5, 7)) - 1,
                      Number(selectedDate.slice(8, 10))
                    ).toLocaleDateString("en-US", {
                      weekday: "long",
                      day: "numeric",
                      month: "long"
                    })
                  : "Select a date"}
              </p>
            </div>
          </div>

          {!selectedDate ? (
            <div className="calendar-empty">
              <CalendarDays size={35} />
              <p>Select a day to see its tasks.</p>
            </div>
          ) : selectedTasks.length === 0 ? (
            <div className="calendar-empty">
              <AlertCircle size={35} />
              <p>No tasks scheduled for this day.</p>
            </div>
          ) : (
            <div className="daily-task-list">
              {selectedTasks.map((task) => (
                <div
                  className="daily-task"
                  key={task.id}
                  onClick={() => onEditTask(task)}
                >
                  <div className={`daily-task-icon ${task.status.toLowerCase()}`}>
                    {getStatusIcon(task.status)}
                  </div>

                  <div className="daily-task-content">
                    <h4>{task.title}</h4>
                    <p>{task.description || "No description"}</p>
                    <span>{getStatusLabel(task.status)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Calendar;
