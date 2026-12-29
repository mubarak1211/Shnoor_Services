
import {
    CalendarDays,
    Clock,
    CheckCircle,
    XCircle
} from "lucide-react";

function ProviderStats({ stats }) {
    const items = [
        {
            title: "Today's Appointments",
            value: stats?.today_appointments || 0,
            icon: CalendarDays,
            color: "purple"
        },
        {
            title: "Upcoming",
            value: stats?.upcoming_appointments || 0,
            icon: Clock,
            color: "blue"
        },
        {
            title: "Completed",
            value: stats?.completed_appointments || 0,
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "Cancelled",
            value: stats?.cancelled_appointments || 0,
            icon: XCircle,
            color: "red"
        }
    ];

    return (
        <div className="provider-stats">
            {items.map((item) => {
                const Icon = item.icon;

                return (
                    <div className="provider-stat-card" key={item.title}>
                        <div className={`provider-stat-icon ${item.color}`}>
                            <Icon size={23} strokeWidth={2.5} />
                        </div>

                        <div className="provider-stat-details">
                            <p>{item.title}</p>
                            <h3>{item.value}</h3>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default ProviderStats;
