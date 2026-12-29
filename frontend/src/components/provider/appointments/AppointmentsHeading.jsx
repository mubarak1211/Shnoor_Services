import { CalendarDays } from "lucide-react";

function AppointmentsHeading() {
    return (
        <div className="appointments-heading">
            <div>
                <h2>Appointments</h2>
                <p>
                    Manage appointment requests and track your bookings.
                </p>
            </div>

            <div className="appointments-heading-icon">
                <CalendarDays size={22} />
            </div>
        </div>
    );
}

export default AppointmentsHeading;