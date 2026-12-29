function BookingFilters({ activeFilter, setActiveFilter, counts }) {
    const filters = [
        { label: "Upcoming", value: "upcoming" },
        { label: "Completed", value: "completed" },
        { label: "Cancelled", value: "cancelled" }
    ];

    return (
        <div className="booking-filters">
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    className={activeFilter === filter.value ? "active" : ""}
                    onClick={() => setActiveFilter(filter.value)}
                >
                    {filter.label} ({counts[filter.value]})
                </button>
            ))}
        </div>
    );
}

export default BookingFilters;