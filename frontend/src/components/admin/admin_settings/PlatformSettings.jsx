import {
    Building2,
    Globe,
    Info
} from "lucide-react";

function PlatformSettings() {
    const details = [
        {
            label: "Platform Name",
            value: "Shnoor Services",
            icon: Building2
        },
        {
            label: "Application Type",
            value: "Online Appointment Management System",
            icon: Info
        }
    ];

    return (
        <div className="settings-card">
            <div className="settings-card-heading">
                <div className="settings-section-icon">
                    <Building2 size={20} />
                </div>

                <div>
                    <h2>Platform Information</h2>
                    <p>Basic information about Shnoor Services.</p>
                </div>
            </div>

            <div className="platform-settings-list">
                {details.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div className="platform-setting-item" key={item.label}>
                            <div className="platform-setting-label">
                                <Icon size={17} />
                                <span>{item.label}</span>
                            </div>

                            <strong>{item.value}</strong>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default PlatformSettings;