
import { CalendarCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function TodaySchedule({ appointments = [] }) {
    const today = new Date().toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "2-digit",
        month: "long"
    });

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    };

    const formatStatus = (status) => {
        return status.charAt(0) + status.slice(1).toLowerCase();
    };

    return (
        <div className="provider-schedule-card">
            <div className="provider-schedule-heading">
                <div>
                    <h3>Today's Schedule</h3>
                    <p>{today}</p>
                </div>

                <Link className="schedule-view-btn" to="/provider/schedule">
                    View schedule <ArrowRight size={14} />
                </Link>
            </div>

            {appointments.length === 0 ? (
                <div className="schedule-empty-state">
                    <div className="schedule-empty-icon">
                        <CalendarCheck size={36} strokeWidth={1.6} />
                    </div>

                    <h3>Your day is looking clear!</h3>

                    <p>
                        You don't have any appointments scheduled for today.
                    </p>

                    <span>
                        Enjoy your free time or check your upcoming bookings.
                    </span>
                </div>
            ) : (
                <div className="provider-schedule-list">
                    {appointments.map((appointment) => (
                        <Link
                            className="provider-schedule-item"
                            key={appointment.id}
                            to="/provider/schedule"
                        >
                            <div className="schedule-time">
                                <strong>{formatTime(appointment.appointment_start)}</strong>
                                <span>{formatTime(appointment.appointment_end)}</span>
                            </div>

                            <div className="schedule-customer">
                                <h4>{appointment.customer_name}</h4>
                                <p>
                                    Appointment
                                    {appointment.token && ` · Token #${appointment.token}`}
                                </p>
                            </div>

                            <span className={`schedule-status ${appointment.status.toLowerCase()}`}>
                                {formatStatus(appointment.status)}
                            </span>

                            <ArrowRight size={17} className="schedule-arrow" />
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TodaySchedule;
