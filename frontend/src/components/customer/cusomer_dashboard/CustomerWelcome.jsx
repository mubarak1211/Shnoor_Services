
import { CalendarDays } from "lucide-react";

function CustomerWelcome({ customer }) {
    return (
        <div className="customer-welcome">
            <div>
                <h2>
                    Hello, {customer?.full_name || "Customer"}!
                </h2>

                <p>Your appointments, all in one place.</p>
            </div>

            <div className="welcome-icon">
                <CalendarDays size={70} />
            </div>
        </div>
    );
}

export default CustomerWelcome;
