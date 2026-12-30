import {
    Eye,
    Check,
    X,
    Stethoscope,
    Clock
} from "lucide-react";

function AllAppointments({
    appointments,
    activeFilter,
    today,
    onComplete,
    onCancel,
    onView
}) {
    const filteredAppointments = appointments.filter((appointment) => {
        if (appointment.status === "PENDING") {
            return false;
        }

        if (activeFilter === "All") {
            return true;
        }

        if (activeFilter === "Today") {
            return appointment.date === today;
        }

        if (activeFilter === "Upcoming") {
            return (
                appointment.date > today &&
                appointment.status === "CONFIRMED"
            );
        }

        if (activeFilter === "Pending") {
            return false;
        }

        if (activeFilter === "Completed") {
            return appointment.status === "COMPLETED";
        }

        if (activeFilter === "Cancelled") {
            return appointment.status === "CANCELLED";
        }

        return true;
    });

    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const getStatusLabel = (status) => {
        const labels = {
            CONFIRMED: "Confirmed",
            COMPLETED: "Completed",
            CANCELLED: "Cancelled",
            REJECTED: "Rejected"
        };

        return labels[status] || status;
    };

    const getStatusClass = (status) => {
        return status.toLowerCase();
    };

    return (
        <div className="appointment-table-card">

            <div className="appointment-table-heading">
                <div>
                    <h3>
                        {activeFilter === "All"
                            ? "All Appointments"
                            : `${activeFilter} Appointments`}
                    </h3>

                    <p>
                        View and manage your appointment records.
                    </p>
                </div>

                <span className="total-appointments">
                    {filteredAppointments.length} Appointments
                </span>
            </div>

            {activeFilter === "Pending" ? (
                <div className="empty-appointments">
                    <Clock size={22} />
                    <p>Pending requests are displayed above.</p>
                    <small>
                        Confirm or reject requests from the Appointment Requests section.
                    </small>
                </div>
            ) : filteredAppointments.length > 0 ? (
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
                            {filteredAppointments.map((appointment, index) => (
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
                                            className={`appointment-status ${getStatusClass(
                                                appointment.status
                                            )}`}
                                        >
                                            {getStatusLabel(appointment.status)}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="appointment-actions">
                                            {appointment.status === "CONFIRMED" ? (
                                                <>
                                                    <button
                                                        className="complete-btn"
                                                        type="button"
                                                        onClick={() =>
                                                            onComplete(appointment.id)
                                                        }
                                                    >
                                                        <Check size={13} />
                                                        Complete
                                                    </button>

                                                    <button
                                                        className="reject-btn"
                                                        type="button"
                                                        onClick={() =>
                                                            onCancel(appointment.id)
                                                        }
                                                    >
                                                        <X size={13} />
                                                        Cancel
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    className="view-btn"
                                                    type="button"
                                                    onClick={() => onView(appointment)}
                                                >
                                                    <Eye size={13} />
                                                    View Details
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            ) : (
                <div className="empty-appointments">
                    <Clock size={22} />
                    <p>No appointments found.</p>
                    <small>
                        There are no appointments available under this filter.
                    </small>
                </div>
            )}

        </div>
    );
}

export default AllAppointments;
