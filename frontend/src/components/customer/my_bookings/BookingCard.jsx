
import { CalendarDays, Clock, UserRound } from "lucide-react";

function BookingCard({ booking }) {
    const appointmentDate = new Date(booking.appointment_start);

    const date = appointmentDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const time = appointmentDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    const status = booking.status.toLowerCase();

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
                        SV-{booking.id}
                    </span>
                </div>
            </div>

            <div className="booking-actions">
                <span className={`booking-status ${status}`}>
                    {booking.status}
                </span>
            </div>
        </div>
    );
}

export default BookingCard;
