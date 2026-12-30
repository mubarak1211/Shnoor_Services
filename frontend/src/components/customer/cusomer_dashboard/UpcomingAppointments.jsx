
import {
    CalendarDays,
    ArrowRight,
    Clock,
    Ticket
} from "lucide-react";
import { Link } from "react-router-dom";

function UpcomingAppointments({
    appointments = [],
    onCancel,
    cancellingAppointmentId,
    actionError,
    actionMessage
}) {

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    };

    const formatTimeRange = (start, end) =>
        `${formatTime(start)} - ${formatTime(end)}`;

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase() || "PR";
    };

    return (
        <div className="customer-card upcoming-appointments">
            <div className="customer-card-heading">
                <div>
                    <h3>Upcoming Appointments</h3>
                    <p>Your next scheduled appointments</p>
                </div>

                <Link className="customer-view-all" to="/customer/bookings">
                    View All <ArrowRight size={14} />
                </Link>
            </div>

            {actionMessage && (
                <p className="dashboard-action-message success">{actionMessage}</p>
            )}
            {actionError && (
                <p className="dashboard-action-message error">{actionError}</p>
            )}

            <div className="upcoming-list" aria-label="Upcoming appointments" tabIndex={0}>

                {appointments.length === 0 ? (
                    <div className="upcoming-empty">
                        <div className="upcoming-empty-icon">
                            <CalendarDays size={23} />
                        </div>
                        <h4>No upcoming appointments</h4>
                        <p>When you book a provider, your appointment date, time, and token will show here.</p>
                        <Link to="/customer/book-appointment">
                            Book an appointment <ArrowRight size={14} />
                        </Link>
                    </div>
                ) : (
                    appointments.map((appointment) => (
                        <div
                            className="upcoming-item"
                            key={appointment.id}
                        >

                            <div className="upcoming-top">
                                <div className="provider-avatar">
                                    {getInitials(appointment.provider_name)}
                                </div>

                                <div className="upcoming-provider">
                                    <h4>{appointment.provider_name}</h4>
                                    <p>{appointment.service_name}</p>
                                </div>

                                <span className={`appointment-status ${appointment.status.toLowerCase()}`}>
                                    {appointment.status === "PENDING"
                                        ? "Pending"
                                        : appointment.status}
                                </span>
                            </div>

                            <div className="upcoming-info">

                                <div className="upcoming-info-item">
                                    <CalendarDays size={17} />

                                    <div>
                                        <span>Date</span>
                                        <p>
                                            {formatDate(appointment.appointment_start)}
                                        </p>
                                    </div>
                                </div>

                                <div className="upcoming-info-item">
                                    <Clock size={17} />

                                    <div>
                                        <span>Time</span>
                                        <p>
                                            {formatTimeRange(
                                                appointment.appointment_start,
                                                appointment.appointment_end
                                            )}
                                        </p>
                                    </div>
                                </div>

                                <div className="upcoming-info-item">
                                    <Ticket size={17} />

                                    <div>
                                        <span>Appointment Token</span>
                                        <p>{appointment.token_number}</p>
                                    </div>
                                </div>

                            </div>

                            <div className="upcoming-card-actions">
                                <button
                                    className="cancel-btn"
                                    type="button"
                                    onClick={() => onCancel(appointment)}
                                    disabled={cancellingAppointmentId === appointment.id}
                                >
                                    {cancellingAppointmentId === appointment.id
                                        ? "Cancelling..."
                                        : "Cancel Appointment"}
                                </button>
                            </div>

                        </div>
                    ))
                )}

            </div>
        </div>
    );
}

export default UpcomingAppointments;
