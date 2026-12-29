import {
    CalendarDays,
    Clock,
    CheckCircle,
    XCircle
} from "lucide-react";

const stats = [
    {
        title: "Today's Appointments",
        value: "3",
        change: "+1 from yesterday",
        icon: CalendarDays,
        color: "purple"
    },
    {
        title: "Upcoming",
        value: "5",
        change: "+1",
        icon: Clock,
        color: "blue"
    },
    {
        title: "Completed",
        value: "12",
        change: "+2",
        icon: CheckCircle,
        color: "green"
    },
    {
        title: "Cancelled",
        value: "1",
        change: "-1",
        icon: XCircle,
        color: "red"
    }
];

function ProviderStats() {
    return (
        <div className="provider-stats">
            {stats.map((item) => {
                const Icon = item.icon;

                return (
                    <div className="provider-stat-card" key={item.title}>
                        <div className={`provider-stat-icon ${item.color}`}>
                            <Icon size={23} strokeWidth={2.5} />
                        </div>

                        <div className="provider-stat-details">
                            <p>{item.title}</p>
                            <h3>{item.value}</h3>
                            <span>{item.change}</span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default ProviderStats;