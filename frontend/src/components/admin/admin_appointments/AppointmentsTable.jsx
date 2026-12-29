import { useState } from "react";
import {
    Eye,
    Search,
    ChevronLeft,
    ChevronRight,
    CalendarDays,
    Clock,
    User,
    BriefcaseBusiness,
    X,
    MapPin
} from "lucide-react";

function AppointmentsTable({ appointments }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const itemsPerPage = 5;

    const filters = [
        { label: "All Appointments", value: "ALL" },
        { label: "Pending", value: "PENDING" },
        { label: "Confirmed", value: "CONFIRMED" },
        { label: "Rejected", value: "REJECTED" },
        { label: "Completed", value: "COMPLETED" },
        { label: "Cancelled", value: "CANCELLED" }
    ];

    const filteredAppointments = appointments.filter((appointment) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            appointment.customer_name?.toLowerCase().includes(searchValue) ||
            appointment.provider_name?.toLowerCase().includes(searchValue) ||
            appointment.service_name?.toLowerCase().includes(searchValue);

        const matchesStatus =
            statusFilter === "ALL" || appointment.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;

    const currentAppointments = filteredAppointments.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const getStatusClass = (status) => {
        return status?.toLowerCase() || "";
    };

    return (
        <div className="appointments-table-card">
            <div className="appointments-table-heading">
                <div className="appointments-table-title">
                    <h2>Appointment List</h2>
                    <p>View all appointments and their current status.</p>
                </div>

                <div className="appointments-search">
                    <Search size={17} />

                    <input
                        type="text"
                        placeholder="Search appointments..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            <div className="appointment-filter-section">
                <div className="appointment-filter-group">
                    <span>Appointment Status</span>

                    <div className="appointment-filter-buttons">
                        {filters.map((filter) => (
                            <button
                                key={filter.value}
                                className={`appointment-filter-btn ${
                                    statusFilter === filter.value ? "active" : ""
                                }`}
                                onClick={() => {
                                    setStatusFilter(filter.value);
                                    setCurrentPage(1);
                                }}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="appointments-table-wrapper">
                <table className="appointments-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Provider</th>
                            <th>Service</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentAppointments.length > 0 ? (
                            currentAppointments.map((appointment) => (
                                <tr key={appointment.id}>
                                    <td>
                                        <div className="appointment-customer">
                                            <div className="appointment-avatar">
                                                {appointment.customer_name?.charAt(0).toUpperCase() || "?"}
                                            </div>

                                            <span>
                                                {appointment.customer_name || "N/A"}
                                            </span>
                                        </div>
                                    </td>

                                    <td>{appointment.provider_name || "N/A"}</td>

                                    <td>{appointment.service_name || "N/A"}</td>

                                    <td>{formatDate(appointment.appointment_date)}</td>

                                    <td>{appointment.appointment_time || "N/A"}</td>

                                    <td>
                                        <span className={`appointment-status ${getStatusClass(appointment.status)}`}>
                                            {appointment.status}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="appointment-view-btn"
                                            title="View Details"
                                            onClick={() => setSelectedAppointment(appointment)}
                                        >
                                            <Eye size={17} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7">
                                    <div className="appointments-empty">
                                        No appointments found.
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="appointments-table-footer">
                <p>
                    Showing {filteredAppointments.length === 0 ? 0 : startIndex + 1}
                    {" - "}
                    {Math.min(startIndex + itemsPerPage, filteredAppointments.length)}
                    {" of "}
                    {filteredAppointments.length} appointments
                </p>

                <div className="appointments-pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                    >
                        <ChevronLeft size={18} />
                    </button>

                    <span>
                        {currentPage} / {Math.max(totalPages, 1)}
                    </span>

                    <button
                        disabled={currentPage >= totalPages}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {selectedAppointment && (
                <div
                    className="appointment-modal-overlay"
                    onClick={() => setSelectedAppointment(null)}
                >
                    <div
                        className="appointment-details-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="appointment-modal-heading">
                            <div>
                                <h2>Appointment Details</h2>
                                <p>Complete appointment information.</p>
                            </div>

                            <button
                                className="appointment-modal-close"
                                onClick={() => setSelectedAppointment(null)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="appointment-modal-profile">
                            <div className="appointment-avatar large">
                                {selectedAppointment.customer_name?.charAt(0).toUpperCase() || "?"}
                            </div>

                            <div>
                                <h3>{selectedAppointment.customer_name || "N/A"}</h3>

                                <span className={`appointment-status ${getStatusClass(selectedAppointment.status)}`}>
                                    {selectedAppointment.status}
                                </span>
                            </div>
                        </div>

                        <div className="appointment-details-list">
                            <p>
                                <User size={17} />
                                <span>
                                    <strong>Provider</strong>
                                    {selectedAppointment.provider_name || "N/A"}
                                </span>
                            </p>

                            <p>
                                <BriefcaseBusiness size={17} />
                                <span>
                                    <strong>Service</strong>
                                    {selectedAppointment.service_name || "N/A"}
                                </span>
                            </p>

                            <p>
                                <CalendarDays size={17} />
                                <span>
                                    <strong>Appointment Date</strong>
                                    {formatDate(selectedAppointment.appointment_date)}
                                </span>
                            </p>

                            <p>
                                <Clock size={17} />
                                <span>
                                    <strong>Appointment Time</strong>
                                    {selectedAppointment.appointment_time || "N/A"}
                                </span>
                            </p>

                            <p>
                                <MapPin size={17} />
                                <span>
                                    <strong>Customer Note</strong>
                                    {selectedAppointment.customer_note || "No note provided"}
                                </span>
                            </p>

                            {selectedAppointment.cancellation_reason && (
                                <p>
                                    <X size={17} />
                                    <span>
                                        <strong>Cancellation Reason</strong>
                                        {selectedAppointment.cancellation_reason}
                                    </span>
                                </p>
                            )}
                        </div>

                        <div className="appointment-modal-footer">
                            <button onClick={() => setSelectedAppointment(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AppointmentsTable;