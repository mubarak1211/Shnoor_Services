import { Clock } from "lucide-react";

function WorkingHours({
    startTime,
    setStartTime,
    endTime,
    setEndTime,
    slotDuration
}) {

    return (
        <div className="working-hours-section">

            <div className="availability-card-heading">
                <div className="availability-icon">
                    <Clock size={19} />
                </div>

                <div>
                    <h3>Working Hours</h3>
                    <p>Set your daily appointment availability.</p>
                </div>
            </div>

            <div className="working-hours-fields">

                <div className="working-hours-field">
                    <label>Start Time</label>

                    <input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                    />
                </div>

                <div className="working-hours-field">
                    <label>End Time</label>

                    <input
                        type="time"
                        value={endTime}
                        min={startTime}
                        onChange={(e) => setEndTime(e.target.value)}
                    />
                </div>

            </div>

            <div className="working-hours-note">
                Appointment slots are automatically divided into {slotDuration === 30 ? "30-minute" : "one-hour"} intervals.
            </div>

        </div>
    );
}

export default WorkingHours;
