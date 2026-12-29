
import {
    CalendarDays,
    ArrowRight,
    Clock,
    Ticket
} from "lucide-react";

function UpcomingAppointments({ appointments = [] }) {

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    };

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

                <button className="customer-view-all">
                    View All <ArrowRight size={14} />
                </button>
            </div>

            <div className="upcoming-list">

                {appointments.length === 0 ? (
                    <p>No upcoming appointments found.</p>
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

                                <span className="appointment-status">
                                    {appointment.status}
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
                                            {formatTime(appointment.appointment_start)}
                                        </p>
                                    </div>
                                </div>

                                <div className="upcoming-info-item">
                                    <Ticket size={17} />

                                    <div>
                                        <span>Booking ID</span>
                                        <p>SV-{appointment.id}</p>
                                    </div>
                                </div>

                            </div>

                            <div className="upcoming-card-actions">
                                <button className="reschedule-btn">
                                    Reschedule
                                </button>

                                <button className="cancel-btn">
                                    Cancel Appointment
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
