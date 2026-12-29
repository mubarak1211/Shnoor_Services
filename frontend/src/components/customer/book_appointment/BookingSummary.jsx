import {
    CalendarDays,
    Clock,
    Stethoscope,
    UserRound,
    Ticket
} from "lucide-react";

function BookingSummary({ category, provider, date, time, appointment }) {

    const formattedDate = date
        ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
            month: "short",
            day: "numeric",
            year: "numeric"
        })
        : "Not selected";

    const formattedTime = time
        ? new Date(time).toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        })
        : "Not selected";

    return (
        <div className="booking-summary-card">

            <div className="summary-heading">
                <h3>Booking Summary</h3>
                <p>Review your appointment details.</p>
            </div>

            <div className="summary-provider">
                <div className="provider-avatar">
                    <UserRound size={30} />
                </div>

                <div>
                    <h4>{provider || "Select a provider"}</h4>
                    <p>{category || "Select a category"}</p>
                </div>
            </div>

            <div className="summary-details">

                <div className="summary-item">
                    <span><Stethoscope size={17} /></span>
                    <div>
                        <small>Selected Category</small>
                        <p>{category || "Not selected"}</p>
                    </div>
                </div>

                <div className="summary-item">
                    <span><CalendarDays size={17} /></span>
                    <div>
                        <small>Appointment Date</small>
                        <p>{formattedDate}</p>
                    </div>
                </div>

                <div className="summary-item">
                    <span><Clock size={17} /></span>
                    <div>
                        <small>Appointment Time</small>
                        <p>{formattedTime}</p>
                    </div>
                </div>

            </div>

            <div className="summary-token">
                <Ticket size={22} />
                <div>
                    <small>Booking Reference</small>
                    <h3>
                        {appointment
                            ? `#${appointment.id}`
                            : "Generated after confirmation"}
                    </h3>
                </div>
            </div>

            <div className="summary-note">
                {appointment
                    ? `Your appointment has been booked successfully. Current status: ${appointment.status}.`
                    : "Your appointment will be pending until the provider confirms your booking."}
            </div>

        </div>
    );
}

export default BookingSummary;