import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Stethoscope,
    Ticket,
    UserRound
} from "lucide-react";

function formatDate(value) {
    return new Date(value).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function formatTime(value) {
    return new Date(value).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

function BookingSuccess({ appointment, provider, category, onBookAnother }) {
    const statusLabel = appointment.status === "PENDING"
        ? "Pending provider confirmation"
        : appointment.status;

    return (
        <section className="booking-confirmation-page" role="status">
            <div className="booking-confirmation-card">
                <div className="booking-confirmation-icon">
                    <CheckCircle2 size={42} strokeWidth={1.8} />
                </div>

                <span className="booking-confirmation-eyebrow">
                    REQUEST SUBMITTED
                </span>
                <h2>Appointment booked successfully</h2>
                <p className="booking-confirmation-message">
                    Your request has been sent to {provider}. The provider will
                    review it and update the appointment status.
                </p>

                <div className="booking-confirmation-status">
                    <span className="booking-confirmation-status-dot" />
                    {statusLabel}
                </div>

                <div className="booking-confirmation-details">
                    <div className="booking-confirmation-detail">
                        <UserRound size={18} />
                        <div>
                            <small>Provider</small>
                            <strong>{provider}</strong>
                        </div>
                    </div>

                    <div className="booking-confirmation-detail">
                        <Ticket size={18} />
                        <div>
                            <small>Appointment token</small>
                            <strong>#{appointment.token_number}</strong>
                        </div>
                    </div>

                    <div className="booking-confirmation-detail">
                        <CalendarDays size={18} />
                        <div>
                            <small>Date</small>
                            <strong>{formatDate(appointment.appointment_start)}</strong>
                        </div>
                    </div>

                    <div className="booking-confirmation-detail">
                        <Clock3 size={18} />
                        <div>
                            <small>Time</small>
                            <strong>
                                {formatTime(appointment.appointment_start)} - {formatTime(appointment.appointment_end)}
                            </strong>
                        </div>
                    </div>

                    <div className="booking-confirmation-detail">
                        <Stethoscope size={18} />
                        <div>
                            <small>Category</small>
                            <strong>{category}</strong>
                        </div>
                    </div>
                </div>

                <button
                    className="booking-confirmation-another"
                    type="button"
                    onClick={onBookAnother}
                >
                    Book another appointment
                    <ArrowRight size={17} />
                </button>
            </div>
        </section>
    );
}

export default BookingSuccess;
