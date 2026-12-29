function TopProviders({ providers = [] }) {
    return (
        <div className="dashboard-card top-providers">
            <div className="dashboard-card-heading">
                <div>
                    <h3>Top Providers</h3>
                    <p>Most active service providers</p>
                </div>

                <span className="view-all">View All</span>
            </div>

            <div className="provider-list">
                {providers.length > 0 ? (
                    providers.map((provider, index) => (
                        <div className="provider-item" key={provider.id}>
                            <div className="provider-rank">
                                {index + 1}
                            </div>

                            <div className="provider-avatar">
                                {provider.full_name?.charAt(0) || "P"}
                            </div>

                            <div className="provider-details">
                                <h4>
                                    {provider.business_name ||
                                        provider.full_name}
                                </h4>

                                <p>{provider.full_name}</p>
                            </div>

                            <div className="provider-performance">
                                <strong>
                                    ★ {Number(provider.average_rating || 0).toFixed(1)}
                                </strong>

                                <span>
                                    {Number(provider.total_appointments || 0)} bookings
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No providers available yet.</p>
                )}
            </div>
        </div>
    );
}

export default TopProviders;