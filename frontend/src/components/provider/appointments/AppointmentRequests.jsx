import {
    Bell,
    Check,
    X,
    Stethoscope,
    Clock
} from "lucide-react";

function AppointmentRequests({
    appointments,
    onConfirm,
    onReject
}) {
    return (
        <div className="appointment-table-card">

            <div className="appointment-table-heading">
                <div>
                    <h3>Appointment Requests</h3>
                    <p>
                        Review and respond to new appointment bookings.
                    </p>
                </div>

                <span className="pending-count">
                    <Bell size={13} />
                    {appointments.length} Pending
                </span>
            </div>

            {appointments.length > 0 ? (
                <div className="appointment-table-wrapper">
                    <table className="appointment-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Customer</th>
                                <th>Appointment</th>
                                <th>Date & Time</th>
                                <th>Token</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {appointments.map((appointment, index) => (
                                <tr key={appointment.id}>
                                    <td>{index + 1}</td>

                                    <td>
                                        <div className="appointment-customer">
                                            <div className="customer-avatar">
                                                {appointment.name.charAt(0)}
                                            </div>

                                            <div>
                                                <strong>{appointment.name}</strong>
                                                <small>{appointment.email}</small>
                                            </div>
                                        </div>
                                    </td>

                                    <td>
                                        <div className="appointment-service">
                                            <Stethoscope size={15} />

                                            <div>
                                                <strong>{appointment.service}</strong>
                                                <small>{appointment.duration}</small>
                                            </div>
                                        </div>
                                    </td>

                                    <td>
                                        <div className="appointment-date">
                                            <strong>{appointment.date}</strong>

                                            <small>
                                                <Clock size={12} />
                                                {appointment.time}
                                            </small>
                                        </div>
                                    </td>

                                    <td>
                                        <span className="appointment-token">
                                            {appointment.token}
                                        </span>
                                    </td>

                                    <td>
                                        <span className="appointment-status pending">
                                            Pending
                                        </span>
                                    </td>

                                    <td>
                                        <div className="appointment-actions">
                                            <button
                                                className="confirm-btn"
                                                type="button"
                                                onClick={() => onConfirm(appointment.id)}
                                            >
                                                <Check size={13} />
                                                Confirm
                                            </button>

                                            <button
                                                className="reject-btn"
                                                type="button"
                                                onClick={() => onReject(appointment.id)}
                                            >
                                                <X size={13} />
                                                Reject
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="empty-appointments">
                    <Bell size={22} />
                    <p>No pending appointment requests.</p>
                    <small>New booking requests will appear here.</small>
                </div>
            )}

        </div>
    );
}

export default AppointmentRequests;
