import { CalendarDays } from "lucide-react";

function ProviderWelcome() {
    return (
        <div className="provider-welcome">
            <div>
                <h2>Welcome back, Dr. Priya Sharma!</h2>
                <p>Manage your appointments and schedule with ease.</p>
            </div>

            <div className="provider-welcome-icon">
                <CalendarDays size={62} strokeWidth={1.5} />
            </div>
        </div>
    );
}

export default ProviderWelcome;