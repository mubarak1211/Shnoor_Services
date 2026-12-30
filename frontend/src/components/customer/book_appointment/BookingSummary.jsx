import {
    CalendarDays,
    Clock,
    Stethoscope,
    UserRound,
    Ticket,
    CheckCircle2
} from "lucide-react";

function BookingSummary({ category, provider, date, time, appointment }) {
    const appointmentDate = appointment?.appointment_start
        ? new Date(appointment.appointment_start)
        : date
            ? new Date(`${date}T00:00:00+05:30`)
            : null;

    const appointmentTime = appointment?.appointment_start
        ? new Date(appointment.appointment_start)
        : time
            ? new Date(time)
            : null;

    const formattedDate = appointmentDate
        ? appointmentDate.toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
            month: "short",
            day: "numeric",
            year: "numeric"
        })
        : "Not selected";

    const formatTime = (value) => new Date(value).toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

    const formattedTime = appointment?.appointment_start && appointment?.appointment_end
        ? `${formatTime(appointment.appointment_start)} - ${formatTime(appointment.appointment_end)}`
        : appointmentTime
            ? formatTime(appointmentTime)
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
                    <small>Appointment Token</small>
                    <h3>
                        {appointment
                            ? `#${appointment.token_number}`
                            : "Generated after request"}
                    </h3>
                </div>
            </div>

            {appointment ? (
                <div className="booking-success-state" role="status">
                    <CheckCircle2 size={24} />
                    <div>
                        <strong>Appointment request sent successfully!</strong>
                        <p>
                            {provider} will review your request. Status: {appointment.status}.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="summary-note">
                    Your appointment request will be pending until the provider confirms it.
                </div>
            )}

        </div>
    );
}

export default BookingSummary;
