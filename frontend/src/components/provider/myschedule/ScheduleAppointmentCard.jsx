
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import ScheduleAppointmentCard from "./ScheduleAppointmentCard";

function SelectedDateAppointments({
    selectedDate,
    appointments,
    onSelectAppointment
}) {
    const [activeFilter, setActiveFilter] = useState("ALL");

    const filters = [
        { label: "All", value: "ALL" },
        { label: "Upcoming", value: "UPCOMING" },
        { label: "Completed", value: "COMPLETED" },
        { label: "Cancelled", value: "CANCELLED" }
    ];

    const now = Date.now();

    const filteredAppointments = appointments.filter(appointment => {
        if (activeFilter === "ALL") return true;

        if (activeFilter === "UPCOMING") {
            return (
                ["PENDING", "CONFIRMED"].includes(appointment.status) &&
                new Date(appointment.appointment_start).getTime() > now
            );
        }

        if (activeFilter === "COMPLETED") {
            return appointment.status === "COMPLETED";
        }

        if (activeFilter === "CANCELLED") {
            return ["CANCELLED", "REJECTED"].includes(appointment.status);
        }

        return true;
    });

    const getCount = (filter) => {
        return appointments.filter(appointment => {
            if (filter === "ALL") return true;

            if (filter === "UPCOMING") {
                return (
                    ["PENDING", "CONFIRMED"].includes(appointment.status) &&
                    new Date(appointment.appointment_start).getTime() > now
                );
            }

            if (filter === "COMPLETED") {
                return appointment.status === "COMPLETED";
            }

            return ["CANCELLED", "REJECTED"].includes(appointment.status);
        }).length;
    };

    const formattedDate = new Date(
        `${selectedDate}T12:00:00`
    ).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const sortedAppointments = [...filteredAppointments].sort(
        (a, b) =>
            new Date(a.appointment_start) -
            new Date(b.appointment_start)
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
            </div>

            <div className="schedule-filter-tabs">
                {filters.map(filter => (
                    <button
                        key={filter.value}
                        className={
                            activeFilter === filter.value ? "active" : ""
                        }
                        onClick={() => setActiveFilter(filter.value)}
                    >
                        {filter.label}
                        <span>{getCount(filter.value)}</span>
                    </button>
                ))}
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

                    <h4>No appointments found</h4>
                    <p>
                        There are no {activeFilter === "ALL"
                            ? ""
                            : activeFilter.toLowerCase() + " "
                        }appointments for this date.
                    </p>
                </div>
            )}
        </div>
    );
}

export default SelectedDateAppointments;
