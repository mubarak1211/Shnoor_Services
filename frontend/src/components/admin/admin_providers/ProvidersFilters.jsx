import { Search, Filter } from "lucide-react";

function ProvidersFilters({
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    categories
}) {
    return (
        <div className="providers-filters">
            <div className="providers-filter-heading">
                <div className="providers-filter-title">
                    <Filter size={19} />
                    <h2>All Providers</h2>
                </div>

                <p>View and manage registered service providers.</p>
            </div>

            <div className="providers-filter-controls">
                <div className="providers-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search provider or business..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                >
                    <option value="ALL">All Categories</option>

                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="ALL">All Statuses</option>
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                </select>
            </div>
        </div>
    );
}

export default ProvidersFilters;