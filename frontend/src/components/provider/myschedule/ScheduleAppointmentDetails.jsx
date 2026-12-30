import { X, UserRound, Mail, Phone, Clock, CalendarDays } from "lucide-react";

function ScheduleAppointmentDetails({ appointment, onClose }) {
    if (!appointment) return null;

    const formatTime = (value) => {
        return new Date(value).toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const formatDate = (value) => {
        return new Date(value).toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    return (
        <div className="schedule-modal-overlay" onClick={onClose}>
            <div
                className="schedule-details-modal"
                onClick={event => event.stopPropagation()}
            >
                <div className="schedule-modal-header">
                    <div>
                        <h3>Appointment Details</h3>
                        <p>View customer and booking information</p>
                    </div>

                    <button onClick={onClose} aria-label="Close">
                        <X size={20} />
                    </button>
                </div>

                <div className="schedule-details-customer">
                    <div className="schedule-details-avatar">
                        <UserRound size={25} />
                    </div>

                    <div>
                        <h4>{appointment.customer_name}</h4>
                        <span className={`schedule-status ${appointment.status.toLowerCase()}`}>
                            {appointment.status}
                        </span>
                    </div>
                </div>

                <div className="schedule-details-section">
                    <h4>Customer Information</h4>

                    <div className="schedule-detail-row">
                        <Mail size={17} />
                        <span>{appointment.customer_email || "Not available"}</span>
                    </div>

                    <div className="schedule-detail-row">
                        <Phone size={17} />
                        <span>{appointment.customer_phone || "Not available"}</span>
                    </div>
                </div>

                <div className="schedule-details-section">
                    <h4>Booking Information</h4>

                    <div className="schedule-detail-row">
                        <CalendarDays size={17} />
                        <span>{formatDate(appointment.appointment_start)}</span>
                    </div>

                    <div className="schedule-detail-row">
                        <Clock size={17} />
                        <span>
                            {formatTime(appointment.appointment_start)} -{" "}
                            {formatTime(appointment.appointment_end)}
                        </span>
                    </div>

                    <div className="schedule-detail-row">
                        <span className="schedule-detail-label">Token</span>
                        <span>{appointment.token ?? "Not available"}</span>
                    </div>

                    <div className="schedule-detail-row">
                        <span className="schedule-detail-label">Appointment</span>
                        <span>{appointment.service_name || "Not available"}</span>
                    </div>

                    {appointment.customer_note && (
                        <div className="schedule-customer-note">
                            <h5>Customer Note</h5>
                            <p>{appointment.customer_note}</p>
                        </div>
                    )}

                    {appointment.cancellation_reason && (
                        <div className="schedule-customer-note">
                            <h5>Cancellation Reason</h5>
                            <p>{appointment.cancellation_reason}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ScheduleAppointmentDetails;
