import {
    Eye,
    Check,
    X,
    Stethoscope,
    Clock
} from "lucide-react";

function AppointmentTable({
    appointments,
    onView,
    onComplete,
    onCancel
}) {
    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const statusLabels = {
        CONFIRMED: "Confirmed",
        COMPLETED: "Completed",
        CANCELLED: "Cancelled",
        REJECTED: "Rejected"
    };

    return (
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
                    {appointments.length > 0 ? (
                        appointments.map((appointment, index) => (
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
                                        <strong>{formatDate(appointment.date)}</strong>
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
                                    <span
                                        className={`appointment-status ${appointment.status.toLowerCase()}`}
                                    >
                                        {statusLabels[appointment.status] || appointment.status}
                                    </span>
                                </td>

                                <td>
                                    <div className="appointment-actions">
                                        <button
                                            className="view-btn"
                                            type="button"
                                            onClick={() => onView(appointment)}
                                        >
                                            <Eye size={13} />
                                            View
                                        </button>

                                        {appointment.status === "CONFIRMED" && (
                                            <>
                                                <button
                                                    className="complete-btn"
                                                    type="button"
                                                    onClick={() => onComplete(appointment.id)}
                                                >
                                                    <Check size={13} />
                                                    Complete
                                                </button>

                                                <button
                                                    className="reject-btn"
                                                    type="button"
                                                    onClick={() => onCancel(appointment.id)}
                                                >
                                                    <X size={13} />
                                                    Cancel
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="empty-appointments">
                                No appointments found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default AppointmentTable;
