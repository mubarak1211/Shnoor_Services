import { X, CalendarDays, Clock, User, Stethoscope } from "lucide-react";

function AppointmentDetails({ appointment, onClose }) {
    if (!appointment) return null;

    return (
        <div className="appointment-modal-overlay" onClick={onClose}>
            <div
                className="appointment-details-modal"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="appointment-modal-heading">
                    <div>
                        <h3>Appointment Details</h3>
                        <p>Complete appointment information</p>
                    </div>

                    <button type="button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="appointment-details-content">
                    <div className="appointment-detail-item">
                        <User size={18} />
                        <div>
                            <small>Customer Name</small>
                            <strong>{appointment.name}</strong>
                        </div>
                    </div>

                    <div className="appointment-detail-item">
                        <span className="detail-icon">
                            @
                        </span>
                        <div>
                            <small>Email Address</small>
                            <strong>{appointment.email}</strong>
                        </div>
                    </div>

                    <div className="appointment-detail-item">
                        <Stethoscope size={18} />
                        <div>
                            <small>Appointment</small>
                            <strong>{appointment.service}</strong>
                        </div>
                    </div>

                    <div className="appointment-detail-item">
                        <CalendarDays size={18} />
                        <div>
                            <small>Appointment Date</small>
                            <strong>{appointment.date}</strong>
                        </div>
                    </div>

                    <div className="appointment-detail-item">
                        <Clock size={18} />
                        <div>
                            <small>Appointment Time</small>
                            <strong>
                                {appointment.time}
                                {appointment.duration && ` (${appointment.duration})`}
                            </strong>
                        </div>
                    </div>

                    <div className="appointment-detail-item">
                        <div>
                            <small>Appointment Token</small>
                            <strong>{appointment.token}</strong>
                        </div>
                    </div>

                    <div className="appointment-detail-item">
                        <div>
                            <small>Status</small>
                            <strong>{appointment.status}</strong>
                        </div>
                    </div>
                </div>

                <div className="appointment-modal-footer">
                    <button type="button" onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AppointmentDetails;
