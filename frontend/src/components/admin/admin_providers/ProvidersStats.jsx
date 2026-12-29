import {
    Users,
    Clock,
    CheckCircle,
    XCircle
} from "lucide-react";

function ProvidersStats({ providers }) {
    const totalProviders = providers.length;

    const pendingProviders = providers.filter(
        (provider) => provider.approval_status === "PENDING"
    ).length;

    const approvedProviders = providers.filter(
        (provider) => provider.approval_status === "APPROVED"
    ).length;

    const rejectedProviders = providers.filter(
        (provider) => provider.approval_status === "REJECTED"
    ).length;

    const stats = [
        {
            title: "Total Providers",
            count: totalProviders,
            icon: Users,
            color: "purple"
        },
        {
            title: "Pending Approval",
            count: pendingProviders,
            icon: Clock,
            color: "orange"
        },
        {
            title: "Approved Providers",
            count: approvedProviders,
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "Rejected Providers",
            count: rejectedProviders,
            icon: XCircle,
            color: "red"
        }
    ];

    return (
        <div className="providers-stats">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div className="provider-stat-card" key={stat.title}>
                        <div className={`provider-stat-icon ${stat.color}`}>
                            <Icon size={23} />
                        </div>

                        <div className="provider-stat-info">
                            <h2>{stat.count}</h2>
                            <p>{stat.title}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default ProvidersStats;