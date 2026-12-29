import {
    Users,
    BriefcaseBusiness,
    UserRound,
    CalendarDays
} from "lucide-react";

function DashboardStats({ stats = {} }) {
    const totalUsers = Number(stats.total_customers || 0) + Number(stats.total_providers || 0);
    const totalCustomers = Number(stats.total_customers || 0);
    const totalProviders = Number(stats.total_providers || 0);
    const totalAppointments = Number(stats.total_appointments || 0);

    const cards = [
        {
            title: "Total Users",
            value: totalUsers,
            icon: <Users size={24} />,
            color: "purple"
        },
        {
            title: "Total Providers",
            value: totalProviders,
            icon: <BriefcaseBusiness size={24} />,
            color: "blue"
        },
        {
            title: "Total Customers",
            value: totalCustomers,
            icon: <UserRound size={24} />,
            color: "green"
        },
        {
            title: "Total Appointments",
            value: totalAppointments,
            icon: <CalendarDays size={24} />,
            color: "orange"
        }
    ];

    return (
        <div className="dashboard-stats">
            {cards.map((item) => (
                <div className="dashboard-stat-card" key={item.title}>
                    <div className={`stat-icon ${item.color}`}>
                        {item.icon}
                    </div>

                    <div className="stat-details">
                        <p>{item.title}</p>
                        <h3>{item.value.toLocaleString()}</h3>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default DashboardStats;