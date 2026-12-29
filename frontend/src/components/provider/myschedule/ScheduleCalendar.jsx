import { useMemo } from "react";

function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function ScheduleCalendar({
    monthDate,
    selectedDate,
    appointments,
    unavailableDates,
    onSelectDate
}) {
    const calendarDays = useMemo(() => {
        const year = monthDate.getFullYear();
        const month = monthDate.getMonth();

        const firstDay = new Date(year, month, 1);
        const startingDay = firstDay.getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const days = [];

        for (let i = 0; i < startingDay; i++) {
            days.push(null);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    }, [monthDate]);

    const appointmentDates = new Set(
        appointments.map(appointment => appointment.appointment_date)
    );

    const unavailableDateSet = new Set(
        unavailableDates.map(item => item.date)
    );

    const today = getDateKey(new Date());

    return (
        <div className="schedule-calendar-section">
            <div className="schedule-calendar-heading">
                <h3>Calendar</h3>
                <span>Select a date to view appointments</span>
            </div>

            <div className="schedule-calendar">
                <div className="schedule-weekdays">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <div key={day}>{day}</div>
                    ))}
                </div>

                <div className="schedule-calendar-grid">
                    {calendarDays.map((date, index) => {
                        if (!date) {
                            return (
                                <div
                                    key={`empty-${index}`}
                                    className="schedule-calendar-empty"
                                />
                            );
                        }

                        const dateKey = getDateKey(date);
                        const isSelected = selectedDate === dateKey;
                        const isToday = today === dateKey;
                        const hasAppointments = appointmentDates.has(dateKey);
                        const isUnavailable = unavailableDateSet.has(dateKey);

                        return (
                            <button
                                key={dateKey}
                                className={`schedule-calendar-day
                                    ${isSelected ? "selected" : ""}
                                    ${isToday ? "today" : ""}
                                    ${isUnavailable ? "unavailable" : ""}
                                `}
                                onClick={() => onSelectDate(dateKey)}
                            >
                                <span>{date.getDate()}</span>

                                {hasAppointments && (
                                    <span className="schedule-day-indicator" />
                                )}

                                {isUnavailable && (
                                    <span className="schedule-unavailable-indicator" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="schedule-calendar-legend">
                <span>
                    <i className="legend-appointment" />
                    Appointments
                </span>

                <span>
                    <i className="legend-unavailable" />
                    Unavailable
                </span>
            </div>
        </div>
    );
}

export default ScheduleCalendar;