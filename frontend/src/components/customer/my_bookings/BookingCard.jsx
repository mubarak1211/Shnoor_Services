
import { CalendarDays, Clock, UserRound, Star } from "lucide-react";

function BookingCard({ booking, onViewDetails }) {
    const appointmentDate = new Date(booking.appointment_start);

    const date = appointmentDate.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const formatTime = (value) => new Date(value).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
    const time = `${formatTime(booking.appointment_start)} - ${formatTime(booking.appointment_end)}`;

    const status = booking.status.toLowerCase();
    const statusLabels = {
        PENDING: "Pending",
        CONFIRMED: "Confirmed",
        COMPLETED: "Completed",
        CANCELLED: "Cancelled",
        REJECTED: "Rejected"
    };

    return (
        <div className="booking-card">
            <div className="booking-provider">
                <div className="booking-avatar">
                    <UserRound size={30} />
                </div>

                <div className="booking-details">
                    <h3>{booking.provider_name}</h3>
                    <p>{booking.service_name}</p>

                    <div className="booking-date">
                        <CalendarDays size={14} />
                        <span>{date}</span>

                        <span className="booking-dot">•</span>

                        <Clock size={14} />
                        <span>{time}</span>
                    </div>

                    <span className="booking-token">
                        Token {booking.token_number}
                    </span>
                </div>
            </div>

            <div className="booking-actions">
                <span className={`booking-status ${status}`}>
                    {statusLabels[booking.status] || booking.status}
                </span>

                {booking.review_id && (
                    <span className="booking-reviewed-label">
                        <Star size={13} fill="currentColor" />
                        Reviewed · {booking.review_rating}/5
                    </span>
                )}

                <button
                    type="button"
                    className="booking-details-btn"
                    onClick={() => onViewDetails(booking)}
                >
                    View details
                </button>
            </div>
        </div>
    );
}

export default BookingCard;
