import { CalendarDays, Clock, Ticket, ArrowUpRight } from "lucide-react";

function formatTime(value) {
    return new Date(value).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

function ScheduleAppointmentCard({ appointment, onClick }) {
    const initials = appointment.customer_name
        ?.split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "CU";

    return (
        <button
            className="schedule-appointment-card"
            type="button"
            onClick={onClick}
        >
            <div className="schedule-appointment-topline">
                <span className="schedule-appointment-time">
                    <Clock size={14} />
                    {formatTime(appointment.appointment_start)}
                    {" - "}
                    {formatTime(appointment.appointment_end)}
                </span>

                <span className={`schedule-status ${appointment.status.toLowerCase()}`}>
                    {appointment.status}
                </span>
            </div>

            <div className="schedule-appointment-main">
                <div className="schedule-customer-avatar">{initials}</div>

                <div className="schedule-appointment-info">
                    <h4>{appointment.customer_name || "Customer"}</h4>
                    <p>{appointment.service_name || "Appointment"}</p>
                </div>
            </div>

            <div className="schedule-appointment-footer">
                <span className="schedule-appointment-token">
                    <Ticket size={14} />
                    Token #{appointment.token ?? "-"}
                </span>
                <span className="schedule-appointment-open">
                    View details <ArrowUpRight size={14} />
                </span>
            </div>
        </button>
    );
}

export default ScheduleAppointmentCard;
