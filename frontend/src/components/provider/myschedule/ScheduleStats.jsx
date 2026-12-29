
import {
    CalendarDays,
    Clock,
    CheckCircle2,
    XCircle
} from "lucide-react";

function ScheduleStats({ appointments }) {
    const now = Date.now();

    const upcoming = appointments.filter(item =>
        ["PENDING", "CONFIRMED"].includes(item.status) &&
        new Date(item.appointment_start).getTime() > now
    );

    const completed = appointments.filter(
        item => item.status === "COMPLETED"
    );

    const cancelled = appointments.filter(
        item => ["CANCELLED", "REJECTED"].includes(item.status)
    );

    const stats = [
        {
            label: "Total Appointments",
            value: appointments.length,
            icon: CalendarDays,
            color: "purple"
        },
        {
            label: "Upcoming",
            value: upcoming.length,
            icon: Clock,
            color: "blue"
        },
        {
            label: "Completed",
            value: completed.length,
            icon: CheckCircle2,
            color: "green"
        },
        {
            label: "Cancelled",
            value: cancelled.length,
            icon: XCircle,
            color: "red"
        }
    ];

    return (
        <div className="schedule-stats">
            {stats.map(stat => {
                const Icon = stat.icon;

                return (
                    <div className="schedule-stat-card" key={stat.label}>
                        <div className={`schedule-stat-icon ${stat.color}`}>
                            <Icon size={21} />
                        </div>

                        <div>
                            <p>{stat.label}</p>
                            <h3>{stat.value}</h3>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default ScheduleStats;
