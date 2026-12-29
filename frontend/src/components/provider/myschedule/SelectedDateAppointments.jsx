import { CalendarDays } from "lucide-react";
import ScheduleAppointmentCard from "./ScheduleAppointmentCard";

function SelectedDateAppointments({
    selectedDate,
    appointments,
    onSelectAppointment
}) {
    const formattedDate = new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    const sortedAppointments = [...appointments].sort(
        (a, b) => new Date(a.appointment_start) - new Date(b.appointment_start)
    );

    return (
        <div className="selected-date-appointments">
            <div className="selected-date-heading">
                <div>
                    <h3>Appointments</h3>
                    <p>
                        <CalendarDays size={15} />
                        {formattedDate}
                    </p>
                </div>

                <span className="selected-date-count">
                    {appointments.length} appointments
                </span>
            </div>

            {sortedAppointments.length > 0 ? (
                <div className="schedule-appointments-list">
                    {sortedAppointments.map(appointment => (
                        <ScheduleAppointmentCard
                            key={appointment.id}
                            appointment={appointment}
                            onClick={() => onSelectAppointment(appointment)}
                        />
                    ))}
                </div>
            ) : (
                <div className="schedule-empty-state">
                    <div>
                        <CalendarDays size={28} />
                    </div>
                    <h4>No appointments for this date</h4>
                    <p>You don't have any scheduled appointments on this day.</p>
                </div>
            )}
        </div>
    );
}

export default SelectedDateAppointments;