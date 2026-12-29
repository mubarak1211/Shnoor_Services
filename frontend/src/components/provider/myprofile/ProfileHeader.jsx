import { UserRound, ShieldCheck, BriefcaseBusiness } from "lucide-react";

function ProfileHeader({ provider }) {
    const status = provider.approval_status || "PENDING";

    const statusClass = status.toLowerCase();

    const initials = (provider.full_name || "P")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((name) => name[0])
        .join("")
        .toUpperCase();

    return (
        <div className="provider-profile-header">
            <div className="provider-profile-avatar">
                {initials || <UserRound size={32} />}
            </div>

            <div className="provider-profile-header-info">
                <h2>{provider.full_name || "Provider Name"}</h2>

                <p>{provider.email || "Email not available"}</p>

                <div className="provider-profile-header-meta">
                    <span>
                        <BriefcaseBusiness size={15} />
                        {provider.category_name || "Category not assigned"}
                    </span>

                    <span className={`provider-profile-status ${statusClass}`}>
                        <ShieldCheck size={15} />
                        {status.replaceAll("_", " ")}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default ProfileHeader;