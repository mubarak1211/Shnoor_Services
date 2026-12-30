function getTimeAgo(date) {
    const timestamp = new Date(date).getTime();
    if (!Number.isFinite(timestamp)) return "Time unavailable";
    const seconds = Math.floor(
        (Date.now() - timestamp) / 1000
    );

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;

    return `${Math.floor(seconds / 86400)} days ago`;
}

function RecentActivities({ activities = [] }) {
    return (
        <div className="dashboard-card recent-activities">
            <div className="dashboard-card-heading">
                <div>
                    <h3>Recent Activities</h3>
                    <p>Latest activities across the platform</p>
                </div>

                <span className="recent-activity-live">Latest updates</span>
            </div>

            <div className="activity-list">
                {activities.length > 0 ? (
                    activities.map((item) => (
                        <div className="recent-activity-item" key={item.id}>
                            <div
                                className={`activity-avatar ${
                                    item.activity_type?.toLowerCase() || "booking"
                                }`}
                            >
                                {item.user_name?.charAt(0) || "S"}
                            </div>

                            <div className="recent-activity-details">
                                <p>
                                    <strong>{item.user_name}</strong>{" "}
                                    {item.description}
                                </p>

                                <span>
                                    {getTimeAgo(item.created_at)}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="activity-empty-state">
                        <div className="activity-empty-icon">✦</div>
                        <h4>Activity will show up here</h4>
                        <p>
                            New bookings, reviews, and appointment updates will
                            appear as the platform is used.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default RecentActivities;
