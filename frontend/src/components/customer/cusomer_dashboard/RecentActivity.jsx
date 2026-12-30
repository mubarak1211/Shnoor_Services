
import {
    CheckCircle,
    CalendarDays,
    XCircle,
    ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";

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

        if (activity.includes("REJECT")) {
            return {
                title: "Appointment Declined",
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

        if (activity.includes("PENDING") || activity.includes("REQUEST")) {
            return {
                title: "Appointment Request Sent",
                icon: CalendarDays,
                color: "purple"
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
            timeZone: "Asia/Kolkata",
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
                {activities.length > 0 && (
                    <Link className="customer-view-all" to="/customer/bookings">
                        View bookings <ChevronRight size={14} />
                    </Link>
                )}
            </div>

            <div className="recent-activity-list" aria-label="Recent appointment activity" tabIndex={0}>

                {activities.length === 0 ? (
                    <div className="recent-activity-empty">
                        <CalendarDays size={24} />
                        <h4>No activity yet</h4>
                        <p>Your booking requests and provider updates will appear here, including confirmations and completed appointments.</p>
                        <Link to="/customer/book-appointment">
                            Book an appointment
                        </Link>
                    </div>
                ) : (
                    activities.map((activity) => {
                        const style = getActivityStyle(
                            activity.activity_type
                        );

                        const Icon = style.icon;

                        return (
                            <Link
                                className="recent-activity-item"
                                key={activity.id}
                                to={`/customer/bookings?appointmentId=${encodeURIComponent(activity.appointment_id || activity.id)}`}
                                aria-label={`Open details for ${style.title}: ${activity.description}`}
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
                            </Link>
                        );
                    })
                )}

            </div>
        </div>
    );
}

export default RecentActivity;
