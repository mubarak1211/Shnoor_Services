
import {
    CheckCircle,
    CalendarDays,
    XCircle,
    ChevronRight
} from "lucide-react";

function RecentActivity({ activities = [] }) {

    const getActivityStyle = (type) => {
        const activity = type?.toUpperCase() || "";

        if (activity.includes("COMPLET")) {
            return {
                title: "Appointment Completed",
                icon: CheckCircle,
                color: "green"
            };
        }

        if (activity.includes("CANCEL")) {
            return {
                title: "Appointment Cancelled",
                icon: XCircle,
                color: "red"
            };
        }

        if (activity.includes("CONFIRM")) {
            return {
                title: "Appointment Confirmed",
                icon: CheckCircle,
                color: "green"
            };
        }

        return {
            title: "Appointment Booked",
            icon: CalendarDays,
            color: "purple"
        };
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="customer-card recent-activity">
            <div className="customer-card-heading">
                <div>
                    <h3>Recent Activity</h3>
                    <p>Your latest appointment activities</p>
                </div>
            </div>

            <div className="recent-activity-list">

                {activities.length === 0 ? (
                    <p>No recent activities found.</p>
                ) : (
                    activities.map((activity) => {
                        const style = getActivityStyle(
                            activity.activity_type
                        );

                        const Icon = style.icon;

                        return (
                            <div
                                className="recent-activity-item"
                                key={activity.id}
                            >
                                <div className={`recent-activity-icon ${style.color}`}>
                                    <Icon size={20} />
                                </div>

                                <div className="recent-activity-details">
                                    <h4>{style.title}</h4>

                                    <p>{activity.description}</p>

                                    <span>
                                        {formatDate(activity.created_at)}
                                    </span>
                                </div>

                                <ChevronRight
                                    size={18}
                                    className="activity-arrow"
                                />
                            </div>
                        );
                    })
                )}

            </div>
        </div>
    );
}

export default RecentActivity;
