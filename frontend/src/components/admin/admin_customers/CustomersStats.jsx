import { Users, UserCheck, UserX } from "lucide-react";

function CustomersStats({ customers }) {
    const totalCustomers = customers.length;

    const activeCustomers = customers.filter(
        (customer) => customer.is_active
    ).length;

    const inactiveCustomers = customers.filter(
        (customer) => !customer.is_active
    ).length;

    const stats = [
        {
            title: "Total Customers",
            count: totalCustomers,
            icon: Users,
            color: "purple"
        },
        {
            title: "Active Customers",
            count: activeCustomers,
            icon: UserCheck,
            color: "green"
        },
        {
            title: "Inactive Customers",
            count: inactiveCustomers,
            icon: UserX,
            color: "red"
        }
    ];

    return (
        <div className="customers-stats">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div className="customer-stat-card" key={stat.title}>
                        <div className={`customer-stat-icon ${stat.color}`}>
                            <Icon size={23} />
                        </div>

                        <div className="customer-stat-info">
                            <h2>{stat.count}</h2>
                            <p>{stat.title}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default CustomersStats;