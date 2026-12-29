
import {
    CalendarDays,
    CheckCircle,
    XCircle
} from "lucide-react";

function CustomerStats({ stats }) {
    const statItems = [
        {
            title: "Upcoming",
            value: stats?.upcoming ?? 0,
            icon: CalendarDays,
            color: "purple"
        },
        {
            title: "Completed",
            value: stats?.completed ?? 0,
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "Cancelled",
            value: stats?.cancelled ?? 0,
            icon: XCircle,
            color: "red"
        }
    ];

    return (
        <div className="customer-stats">
            {statItems.map((item) => {
                const Icon = item.icon;

                return (
                    <div className="customer-stat-card" key={item.title}>
                        <div className={`customer-stat-icon ${item.color}`}>
                            <Icon size={25} strokeWidth={2.5} />
                        </div>

                        <div>
                            <h3>{Number(item.value)}</h3>
                            <p>{item.title}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default CustomerStats;
