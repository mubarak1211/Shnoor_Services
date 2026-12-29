const filters = [
    "All",
    "Today",
    "Upcoming",
    "Pending",
    "Completed",
    "Cancelled"
];

function AppointmentFilters({ activeFilter, setActiveFilter }) {
    return (
        <div className="appointment-filters">
            {filters.map((filter, index) => (
                <button
                    key={filter}
                    type="button"
                    className={`${activeFilter === filter ? "active" : ""} ${
                        index === 3 ? "status-filter" : ""
                    }`}
                    onClick={() => setActiveFilter(filter)}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}

export default AppointmentFilters;