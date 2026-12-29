import { UserRound } from "lucide-react";

function ProfileCard({ profile }) {

    const memberSince = profile.registered_at
        ? new Date(profile.registered_at).toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        })
        : "Not available";

    return (
        <div className="profile-card">

            <div className="profile-avatar">
                <UserRound size={55} />
            </div>

            <h3>{profile.full_name}</h3>

            <p className="profile-email">
                {profile.email}
            </p>

            <span className="profile-member">
                Customer
            </span>

            <div className="profile-card-info">
                <span>Member Since</span>
                <strong>{memberSince}</strong>
            </div>

        </div>
    );
}

export default ProfileCard;