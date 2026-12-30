function ActivityOverview({ activity = [] }) {
    const total = activity.reduce(
        (sum, item) => sum + Number(item.total || 0),
        0
    );

    const maxCount = Math.max(
        ...activity.map((item) => Number(item.total || 0)),
        1
    );

    return (
        <div className="dashboard-card activity-overview">
            <div className="dashboard-card-heading">
                <div>
                    <h3>Appointment Overview</h3>
                    <p>Weekly appointment activity</p>
                </div>

                <span className="activity-total">
                    {total} Appointments
                </span>
            </div>

            <div className="activity-chart">
                {activity.length > 0 ? (
                    activity.map((item) => {
                        const count = Number(item.total || 0);
                        const dateKey = item.date instanceof Date
                            ? item.date.toISOString().slice(0, 10)
                            : String(item.date || "").slice(0, 10);
                        const [year, month, date] = dateKey.split("-").map(Number);
                        const day = year && month && date
                            ? new Date(Date.UTC(year, month - 1, date)).toLocaleDateString(
                                "en-IN",
                                { weekday: "short", timeZone: "UTC" }
                            )
                            : "—";

                        return (
                            <div className="activity-bar-item" key={item.date}>
                                <span className="activity-count">
                                    {count}
                                </span>

                                <div className="activity-bar-wrapper">
                                    <div
                                        className="activity-bar"
                                        style={{
                                            height: `${count ? Math.max(8, (count / maxCount) * 100) : 0}%`
                                        }}
                                        title={`${count} appointment${count === 1 ? "" : "s"}`}
                                    ></div>
                                </div>

                                <span className="activity-day">
                                    {day}
                                </span>
                            </div>
                        );
                    })
                ) : (
                    <p>No appointment activity available.</p>
                )}
            </div>
        </div>
    );
}

export default ActivityOverview;
