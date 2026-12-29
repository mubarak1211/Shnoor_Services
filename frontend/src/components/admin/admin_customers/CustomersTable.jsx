import { useState } from "react";
import {
    Eye,
    Power,
    ChevronLeft,
    ChevronRight,
    Mail,
    Phone,
    MapPin,
    X,
    CalendarDays
} from "lucide-react";

function CustomersTable({ customers, onUpdateStatus }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const customersPerPage = 5;

    const filteredCustomers = customers.filter((customer) => {
        const searchValue = search.toLowerCase();

        const searchMatch =
            (customer.full_name || "").toLowerCase().includes(searchValue) ||
            (customer.email || "").toLowerCase().includes(searchValue) ||
            (customer.phone || "").toLowerCase().includes(searchValue);

        const statusMatch =
            statusFilter === "ALL" ||
            (statusFilter === "ACTIVE" && customer.is_active) ||
            (statusFilter === "INACTIVE" && !customer.is_active);

        return searchMatch && statusMatch;
    });

    const totalPages = Math.ceil(
        filteredCustomers.length / customersPerPage
    );

    const startIndex = (currentPage - 1) * customersPerPage;

    const currentCustomers = filteredCustomers.slice(
        startIndex,
        startIndex + customersPerPage
    );

    const changeFilter = (value) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (customer) => {
        onUpdateStatus(customer.id, !customer.is_active);
        setSelectedCustomer(null);
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="customers-table-card">
            <div className="customers-table-heading">
                <div className="customers-table-title">
                    <h2>All Customers</h2>
                    <p>View and manage registered customer accounts.</p>
                </div>

                <div className="customers-search">
                    <input
                        type="text"
                        placeholder="Search customers..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            <div className="customer-filter-section">
                <div className="customer-filter-group">
                    <span>Account Status</span>

                    <div className="customer-filter-buttons">
                        {[
                            { label: "All Customers", value: "ALL" },
                            { label: "Active", value: "ACTIVE" },
                            { label: "Inactive", value: "INACTIVE" }
                        ].map((filter) => (
                            <button
                                key={filter.value}
                                className={
                                    statusFilter === filter.value
                                        ? "customer-filter-btn active"
                                        : "customer-filter-btn"
                                }
                                onClick={() => changeFilter(filter.value)}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="customers-table-wrapper">
                <table className="customers-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Registered</th>
                            <th>Account Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentCustomers.length > 0 ? (
                            currentCustomers.map((customer) => (
                                <tr key={customer.id}>
                                    <td>
                                        <div className="customer-person">
                                            <div className="customer-avatar">
                                                {(customer.full_name || "C")
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <span>{customer.full_name}</span>
                                        </div>
                                    </td>

                                    <td>{customer.email || "—"}</td>
                                    <td>{customer.phone || "—"}</td>
                                    <td>{formatDate(customer.created_at)}</td>

                                    <td>
                                        <span
                                            className={`customer-status ${
                                                customer.is_active
                                                    ? "active"
                                                    : "inactive"
                                            }`}
                                        >
                                            {customer.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="customer-actions">
                                            <button
                                                className="customer-action-btn view"
                                                title="View Details"
                                                onClick={() =>
                                                    setSelectedCustomer(customer)
                                                }
                                            >
                                                <Eye size={16} />
                                            </button>

                                            <button
                                                className={`customer-action-btn ${
                                                    customer.is_active
                                                        ? "deactivate"
                                                        : "activate"
                                                }`}
                                                title={
                                                    customer.is_active
                                                        ? "Deactivate"
                                                        : "Activate"
                                                }
                                                onClick={() =>
                                                    handleStatusChange(customer)
                                                }
                                            >
                                                <Power size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="customers-empty">
                                    No customers found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="customers-table-footer">
                <p>
                    Showing {filteredCustomers.length === 0 ? 0 : startIndex + 1}
                    {" - "}
                    {Math.min(
                        startIndex + customersPerPage,
                        filteredCustomers.length
                    )}
                    {" of "}
                    {filteredCustomers.length} customers
                </p>

                <div className="customers-pagination">
                    <button
                        disabled={currentPage <= 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                    >
                        <ChevronLeft size={17} />
                    </button>

                    <span>
                        {currentPage} / {Math.max(totalPages, 1)}
                    </span>

                    <button
                        disabled={currentPage >= totalPages || totalPages === 0}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                    >
                        <ChevronRight size={17} />
                    </button>
                </div>
            </div>

            {selectedCustomer && (
                <div
                    className="customer-modal-overlay"
                    onClick={() => setSelectedCustomer(null)}
                >
                    <div
                        className="customer-details-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="customer-modal-heading">
                            <div>
                                <h2>Customer Details</h2>
                                <p>Complete customer account information.</p>
                            </div>

                            <button
                                className="customer-modal-close-icon"
                                onClick={() => setSelectedCustomer(null)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="customer-modal-profile">
                            <div className="customer-avatar large">
                                {(selectedCustomer.full_name || "C")
                                    .charAt(0)
                                    .toUpperCase()}
                            </div>

                            <div>
                                <h3>{selectedCustomer.full_name}</h3>

                                <span
                                    className={`customer-status ${
                                        selectedCustomer.is_active
                                            ? "active"
                                            : "inactive"
                                    }`}
                                >
                                    {selectedCustomer.is_active
                                        ? "Active Account"
                                        : "Inactive Account"}
                                </span>
                            </div>
                        </div>

                        <div className="customer-details-list">
                            <p>
                                <Mail size={16} />
                                {selectedCustomer.email || "Email not provided"}
                            </p>

                            <p>
                                <Phone size={16} />
                                {selectedCustomer.phone || "Phone not provided"}
                            </p>

                            <p>
                                <MapPin size={16} />
                                {[
                                    selectedCustomer.address,
                                    selectedCustomer.city,
                                    selectedCustomer.state,
                                    selectedCustomer.postal_code
                                ].filter(Boolean).join(", ") || "Address not provided"}
                            </p>

                            <p>
                                <CalendarDays size={16} />
                                Registered on {formatDate(selectedCustomer.created_at)}
                            </p>
                        </div>

                        <div className="customer-modal-actions">
                            <button
                                className={
                                    selectedCustomer.is_active
                                        ? "customer-modal-deactivate"
                                        : "customer-modal-activate"
                                }
                                onClick={() =>
                                    handleStatusChange(selectedCustomer)
                                }
                            >
                                <Power size={15} />
                                {selectedCustomer.is_active
                                    ? "Deactivate Customer"
                                    : "Activate Customer"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CustomersTable;