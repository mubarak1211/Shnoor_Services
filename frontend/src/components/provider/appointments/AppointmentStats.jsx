import {
    CalendarDays,
    Clock,
    CheckCircle2,
    XCircle
} from "lucide-react";

function AppointmentStats({ stats }) {
    const statItems = [
        {
            title: "Today's Appointments",
            count: stats.today,
            icon: CalendarDays,
            color: "purple"
        },
        {
            title: "Upcoming Appointments",
            count: stats.upcoming,
            icon: Clock,
            color: "blue"
        },
        {
            title: "Completed Appointments",
            count: stats.completed,
            icon: CheckCircle2,
            color: "green"
        },
        {
            title: "Cancelled Appointments",
            count: stats.cancelled,
            icon: XCircle,
            color: "red"
        }
    ];

    return (
        <div className="appointment-stats">
            {statItems.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        className="appointment-stat-card"
                        key={stat.title}
                    >
                        <div className={`appointment-stat-icon ${stat.color}`}>
                            <Icon size={21} />
                        </div>

                        <div className="appointment-stat-info">
                            <p>{stat.title}</p>
                            <h3>{stat.count}</h3>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default AppointmentStats;