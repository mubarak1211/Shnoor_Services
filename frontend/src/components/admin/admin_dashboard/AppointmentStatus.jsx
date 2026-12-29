const statusTypes = [
    { name: "Pending", color: "pending" },
    { name: "Confirmed", color: "confirmed" },
    { name: "Completed", color: "completed" },
    { name: "Cancelled", color: "cancelled" },
    { name: "Rejected", color: "rejected" }
];

function AppointmentStatus({ statuses = [] }) {
    const statusCounts = statusTypes.map((item) => {
        const matchedStatus = statuses.find(
            (status) =>
                status.status?.toLowerCase() === item.name.toLowerCase()
        );

        return {
            ...item,
            count: Number(matchedStatus?.count || 0)
        };
    });

    const total = statusCounts.reduce(
        (sum, item) => sum + item.count,
        0
    );

    return (
        <div className="dashboard-card appointment-status">
            <div className="dashboard-card-heading">
                <div>
                    <h3>Appointment Status</h3>
                    <p>Current appointment breakdown</p>
                </div>
            </div>

            <div className="status-list">
                {statusCounts.map((item) => (
                    <div className="status-item" key={item.name}>
                        <div className="status-info">
                            <span>
                                <i className={`status-dot ${item.color}`}></i>
                                {item.name}
                            </span>

                            <strong>{item.count}</strong>
                        </div>

                        <div className="status-progress">
                            <div
                                className={`status-progress-fill ${item.color}`}
                                style={{
                                    width: total
                                        ? `${(item.count / total) * 100}%`
                                        : "0%"
                                }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AppointmentStatus;