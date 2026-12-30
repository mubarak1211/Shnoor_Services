
import { useState } from "react";
import {
    Eye,
    Check,
    X,
    Power,
    ChevronLeft,
    ChevronRight,
    Mail,
    Phone,
    MapPin,
    BriefcaseBusiness
} from "lucide-react";
import api from "../../../services/api";

function ProvidersTable({ providers, setProviders }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [categoryFilter, setCategoryFilter] = useState("ALL");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [providerReviews, setProviderReviews] = useState([]);
    const [loadingReviews, setLoadingReviews] = useState(false);
    const [updatingProvider, setUpdatingProvider] = useState(null);

    const providersPerPage = 5;

    const categories = [
        "ALL",
        ...new Set(
            providers
                .map((provider) => provider.category)
                .filter(Boolean)
        )
    ];

    const filteredProviders = providers.filter((provider) => {
        const searchTerm = search.toLowerCase();

        const searchMatch =
            (provider.full_name || "").toLowerCase().includes(searchTerm) ||
            (provider.business_name || "").toLowerCase().includes(searchTerm) ||
            (provider.email || "").toLowerCase().includes(searchTerm);

        const statusMatch =
            statusFilter === "ALL" ||
            provider.approval_status === statusFilter;

        const categoryMatch =
            categoryFilter === "ALL" ||
            provider.category === categoryFilter;

        return searchMatch && statusMatch && categoryMatch;
    });

    const totalPages = Math.ceil(
        filteredProviders.length / providersPerPage
    );

    const startIndex = (currentPage - 1) * providersPerPage;

    const currentProviders = filteredProviders.slice(
        startIndex,
        startIndex + providersPerPage
    );

    const changeFilter = (setter, value) => {
        setter(value);
        setCurrentPage(1);
    };

    const openProviderDetails = async (provider) => {
        setSelectedProvider(provider);
        setProviderReviews([]);
        setLoadingReviews(true);
        try {
            const response = await api.get(`/admin/providers/${provider.id}`);
            setProviderReviews(response.data.provider?.reviews || []);
            setSelectedProvider(response.data.provider || provider);
        } catch (error) {
            console.error("Provider details error:", error);
        } finally {
            setLoadingReviews(false);
        }
    };

    const updateProviderStatus = async (id, status) => {
        if (updatingProvider !== null) return;

        try {
            setUpdatingProvider(id);

            const response = await api.patch(
                `/admin/providers/${id}/approval`,
                {
                    approval_status: status
                }
            );

            const updatedProvider = response.data.provider;

            setProviders((prev) =>
                prev.map((provider) =>
                    String(provider.id) === String(id)
                        ? {
                            ...provider,
                            ...updatedProvider
                        }
                        : provider
                )
            );

            setSelectedProvider(null);
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update provider approval status"
            );
        } finally {
            setUpdatingProvider(null);
        }
    };

    const toggleProviderActive = async (id) => {
        if (updatingProvider !== null) return;

        const provider = providers.find(
            (item) => String(item.id) === String(id)
        );

        if (!provider) return;

        try {
            setUpdatingProvider(id);

            const response = await api.patch(
                `/admin/providers/${id}/status`,
                {
                    is_active: !provider.is_active
                }
            );

            const updatedProvider = response.data.provider;

            setProviders((prev) =>
                prev.map((item) =>
                    String(item.id) === String(id)
                        ? {
                            ...item,
                            ...updatedProvider
                        }
                        : item
                )
            );

            setSelectedProvider(null);
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update provider account status"
            );
        } finally {
            setUpdatingProvider(null);
        }
    };

    const getStatusClass = (status) =>
        (status || "").toLowerCase();

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="providers-table-card">

            <div className="providers-table-heading">
                <div className="providers-table-title">
                    <h2>All Service Providers</h2>
                    <p>Manage and review registered service providers.</p>
                </div>

                <div className="providers-search">
                    <input
                        type="text"
                        placeholder="Search providers..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            <div className="provider-filter-section">
                <div className="provider-filter-group">
                    <h4>Approval Status</h4>

                    <div className="provider-filter-buttons">
                        {[
                            { label: "All Providers", value: "ALL" },
                            { label: "Pending", value: "PENDING" },
                            { label: "Approved", value: "APPROVED" },
                            { label: "Rejected", value: "REJECTED" }
                        ].map((filter) => (
                            <button
                                key={filter.value}
                                className={
                                    statusFilter === filter.value
                                        ? "provider-filter-btn active"
                                        : "provider-filter-btn"
                                }
                                onClick={() =>
                                    changeFilter(setStatusFilter, filter.value)
                                }
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="provider-filter-group">
                    <h4>Category</h4>

                    <div className="provider-filter-buttons">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={
                                    categoryFilter === category
                                        ? "provider-filter-btn active"
                                        : "provider-filter-btn"
                                }
                                onClick={() =>
                                    changeFilter(setCategoryFilter, category)
                                }
                            >
                                {category === "ALL"
                                    ? "All Categories"
                                    : category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="providers-table-wrapper">
                <table className="providers-table">
                    <thead>
                        <tr>
                            <th>Provider</th>
                            <th>Business Name</th>
                            <th>Category</th>
                            <th>Registered</th>
                            <th>Approval Status</th>
                            <th>Account Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentProviders.length > 0 ? (
                            currentProviders.map((provider) => (
                                <tr key={provider.id}>
                                    <td>
                                        <div className="provider-person">
                                            <div className="provider-avatar">
                                                {provider.full_name?.charAt(0) || "P"}
                                            </div>

                                            <div>
                                                <strong>{provider.full_name}</strong>
                                                <span>{provider.email}</span>
                                            </div>
                                        </div>
                                    </td>

                                    <td>{provider.business_name || "-"}</td>

                                    <td>
                                        <span className="provider-category">
                                            {provider.category || "-"}
                                        </span>
                                    </td>

                                    <td>{formatDate(provider.created_at)}</td>

                                    <td>
                                        <span className={`provider-status ${getStatusClass(provider.approval_status)}`}>
                                            {provider.approval_status}
                                        </span>
                                    </td>

                                    <td>
                                        <span className={`provider-account-status ${provider.is_active ? "active" : "inactive"}`}>
                                            {provider.is_active ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="provider-actions">
                                            <button
                                                className="provider-action-btn view"
                                                title="View Details"
                                                onClick={() => openProviderDetails(provider)}
                                            >
                                                <Eye size={16} />
                                            </button>

                                            {provider.approval_status === "PENDING" && (
                                                <>
                                                    <button
                                                        className="provider-action-btn approve"
                                                        title="Approve"
                                                        disabled={updatingProvider !== null}
                                                        onClick={() =>
                                                            updateProviderStatus(
                                                                provider.id,
                                                                "APPROVED"
                                                            )
                                                        }
                                                    >
                                                        <Check size={16} />
                                                    </button>

                                                    <button
                                                        className="provider-action-btn reject"
                                                        title="Reject"
                                                        disabled={updatingProvider !== null}
                                                        onClick={() =>
                                                            updateProviderStatus(
                                                                provider.id,
                                                                "REJECTED"
                                                            )
                                                        }
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </>
                                            )}

                                            {provider.approval_status === "APPROVED" && (
                                                <button
                                                    className={`provider-action-btn ${provider.is_active ? "deactivate" : "activate"}`}
                                                    title={provider.is_active ? "Deactivate" : "Activate"}
                                                    disabled={updatingProvider !== null}
                                                    onClick={() =>
                                                        toggleProviderActive(provider.id)
                                                    }
                                                >
                                                    <Power size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="providers-empty">
                                    No providers found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="providers-table-footer">
                <p>
                    Showing {filteredProviders.length === 0 ? 0 : startIndex + 1}
                    {" - "}
                    {Math.min(
                        startIndex + providersPerPage,
                        filteredProviders.length
                    )}
                    {" of "}
                    {filteredProviders.length} providers
                </p>

                <div className="providers-pagination">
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

            {selectedProvider && (
                <div
                    className="provider-modal-overlay"
                    onClick={() => setSelectedProvider(null)}
                >
                    <div
                        className="provider-details-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="provider-modal-heading">
                            <div>
                                <h2>Provider Details</h2>
                                <p>Complete provider registration information.</p>
                            </div>

                            <button onClick={() => setSelectedProvider(null)}>
                                <X size={20} />
                            </button>
                        </div>

                        <div className="provider-modal-profile">
                            <div className="provider-avatar large">
                                {selectedProvider.full_name?.charAt(0) || "P"}
                            </div>

                            <div>
                                <h3>{selectedProvider.full_name}</h3>
                                <span>{selectedProvider.business_name || "-"}</span>
                            </div>
                        </div>

                        <div className="provider-details-list">
                            <p>
                                <Mail size={16} />
                                {selectedProvider.email}
                            </p>

                            <p>
                                <Phone size={16} />
                                {selectedProvider.phone || "-"}
                            </p>

                            <p>
                                <BriefcaseBusiness size={16} />
                                {selectedProvider.category || "-"}
                            </p>

                            <p>
                                <MapPin size={16} />
                                {[
                                    selectedProvider.address,
                                    selectedProvider.city,
                                    selectedProvider.state,
                                    selectedProvider.postal_code
                                ].filter(Boolean).join(", ") || "-"}
                            </p>
                        </div>

                        <div className="provider-modal-description">
                            <h4>Business Description</h4>
                            <p>{selectedProvider.description || "-"}</p>
                        </div>

                        <section className="provider-modal-reviews">
                            <h4>Customer reviews</h4>
                            {loadingReviews ? (
                                <p>Loading reviews...</p>
                            ) : providerReviews.length ? (
                                providerReviews.map((review) => (
                                    <article className="provider-modal-review" key={review.id}>
                                        <div>
                                            <strong>{review.customer_name}</strong>
                                            <span>{"★".repeat(Number(review.rating))} {review.rating}/5</span>
                                        </div>
                                        <p>{review.comment || "No written comment."}</p>
                                    </article>
                                ))
                            ) : (
                                <p>No reviews yet.</p>
                            )}
                        </section>

                        <div className="provider-modal-actions">
                            {selectedProvider.approval_status === "PENDING" && (
                                <>
                                    <button
                                        className="provider-modal-approve"
                                        disabled={updatingProvider !== null}
                                        onClick={() =>
                                            updateProviderStatus(
                                                selectedProvider.id,
                                                "APPROVED"
                                            )
                                        }
                                    >
                                        Approve Provider
                                    </button>

                                    <button
                                        className="provider-modal-reject"
                                        disabled={updatingProvider !== null}
                                        onClick={() =>
                                            updateProviderStatus(
                                                selectedProvider.id,
                                                "REJECTED"
                                            )
                                        }
                                    >
                                        Reject Provider
                                    </button>
                                </>
                            )}

                            <button
                                className="provider-modal-close"
                                onClick={() => setSelectedProvider(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProvidersTable;
