function BookingFilters({ activeFilter, setActiveFilter, counts }) {
    const filters = [
        { label: "All", value: "all" },
        { label: "Upcoming", value: "upcoming" },
        { label: "Pending", value: "pending" },
        { label: "Confirmed", value: "confirmed" },
        { label: "Completed", value: "completed" },
        { label: "Cancelled", value: "cancelled" },
        { label: "Rejected", value: "rejected" }
    ];

    return (
        <div className="booking-filters">
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    type="button"
                    aria-pressed={activeFilter === filter.value}
                    className={activeFilter === filter.value ? "active" : ""}
                    onClick={() => setActiveFilter(filter.value)}
                >
                    {filter.label} ({counts[filter.value] ?? 0})
                </button>
            ))}
        </div>
    );
}

export default BookingFilters;
