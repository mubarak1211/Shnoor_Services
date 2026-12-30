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
                    <p>Breakdown of all appointments</p>
                </div>
                <span className="status-total">{total.toLocaleString()} total</span>
            </div>

            <div className="status-list">
                {statusCounts.map((item) => {
                    const percent = total ? (item.count / total) * 100 : 0;

                    return (
                        <div className="status-item" key={item.name}>
                            <div className="status-info">
                                <span>
                                    <i className={`status-dot ${item.color}`}></i>
                                    {item.name}
                                </span>
                                <div className="status-metrics">
                                    <strong>{item.count.toLocaleString()}</strong>
                                    <span>{percent.toFixed(1)}%</span>
                                </div>
                            </div>

                            <div className="status-progress">
                                <div
                                    className={`status-progress-fill ${item.color}`}
                                    style={{ width: `${percent}%` }}
                                    role="progressbar"
                                    aria-label={`${item.name} appointments`}
                                    aria-valuemin="0"
                                    aria-valuemax={total}
                                    aria-valuenow={item.count}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default AppointmentStatus;
