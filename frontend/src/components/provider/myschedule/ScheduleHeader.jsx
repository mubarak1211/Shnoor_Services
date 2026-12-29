import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

function ScheduleHeader({ monthDate, onMonthChange, onToday }) {
    const monthLabel = monthDate.toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
    });

    return (
        <div className="schedule-header">
            <div>
                <h2>My Schedule</h2>
                <p>Manage your appointments and daily schedule.</p>
            </div>

            <div className="schedule-header-actions">
                <button
                    className="schedule-today-btn"
                    onClick={onToday}
                >
                    <CalendarDays size={17} />
                    Today
                </button>

                <div className="schedule-month-navigation">
                    <button
                        onClick={() => onMonthChange(-1)}
                        aria-label="Previous month"
                    >
                        <ChevronLeft size={19} />
                    </button>

                    <span>{monthLabel}</span>

                    <button
                        onClick={() => onMonthChange(1)}
                        aria-label="Next month"
                    >
                        <ChevronRight size={19} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ScheduleHeader;