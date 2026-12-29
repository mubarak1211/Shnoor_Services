import { CalendarDays } from "lucide-react";

const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
];

function WorkingDays({ workingDays, setWorkingDays }) {

    const toggleDay = (day) => {
        if (workingDays.includes(day)) {
            setWorkingDays(
                workingDays.filter((item) => item !== day)
            );
        } else {
            setWorkingDays([...workingDays, day]);
        }
    };

    return (
        <div className="working-days-section">

            <div className="availability-card-heading">
                <div className="availability-icon">
                    <CalendarDays size={19} />
                </div>

                <div>
                    <h3>Working Days</h3>
                    <p>Select the days you are available for appointments.</p>
                </div>
            </div>

            <div className="working-days-list">
                {days.map((day) => (
                    <button
                        type="button"
                        key={day}
                        className={`working-day ${
                            workingDays.includes(day) ? "active" : ""
                        }`}
                        onClick={() => toggleDay(day)}
                    >
                        {day.slice(0, 3)}
                    </button>
                ))}
            </div>

            <p className="working-days-hint">
                {workingDays.length} days selected
            </p>

        </div>
    );
}

export default WorkingDays;