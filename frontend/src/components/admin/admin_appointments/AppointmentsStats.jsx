
import {
    CalendarDays,
    Clock,
    CalendarCheck,
    CheckCircle,
    XCircle
} from "lucide-react";

function AppointmentsStats({ appointments }) {
    const stats = [
        {
            title: "Total Appointments",
            count: appointments.length,
            icon: CalendarDays,
            color: "purple"
        },
        {
            title: "Pending",
            count: appointments.filter((item) => item.status === "PENDING").length,
            icon: Clock,
            color: "orange"
        },
        {
            title: "Confirmed",
            count: appointments.filter((item) => item.status === "CONFIRMED").length,
            icon: CalendarCheck,
            color: "blue"
        },
        {
            title: "Completed",
            count: appointments.filter((item) => item.status === "COMPLETED").length,
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "Cancelled",
            count: appointments.filter((item) => item.status === "CANCELLED").length,
            icon: XCircle,
            color: "red"
        }
    ];

    return (
        <div className="appointments-stats">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div className="appointment-stat-card" key={stat.title}>
                        <div className={`appointment-stat-icon ${stat.color}`}>
                            <Icon size={22} />
                        </div>

                        <div className="appointment-stat-info">
                            <h2>{stat.count}</h2>
                            <p>{stat.title}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default AppointmentsStats;
