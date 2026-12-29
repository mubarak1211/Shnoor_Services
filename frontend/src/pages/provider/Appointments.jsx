import { useState } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import AppointmentStats from "../../components/provider/appointments/AppointmentStats";
import AppointmentRequests from "../../components/provider/appointments/AppointmentRequests";
import AppointmentFilters from "../../components/provider/appointments/AppointmentFilters";
import AllAppointments from "../../components/provider/appointments/AllAppointments";
import "../../styles/provider/Appointments.css";

const initialAppointments = [
    {
        id: 1,
        name: "Rohan Das",
        email: "rohan.das@gmail.com",
        service: "Consultation",
        duration: "30 mins",
        date: "2026-12-28",
        time: "11:00 AM",
        token: "SV-1025",
        status: "PENDING"
    },
    {
        id: 2,
        name: "Priya Nair",
        email: "priya.nair@gmail.com",
        service: "Follow-up",
        duration: "45 mins",
        date: "2026-12-29",
        time: "10:00 AM",
        token: "SV-1031",
        status: "PENDING"
    },
    {
        id: 3,
        name: "Sneha Kapoor",
        email: "sneha.kapoor@gmail.com",
        service: "Consultation",
        duration: "30 mins",
        date: "2026-12-28",
        time: "09:00 AM",
        token: "SV-1024",
        status: "CONFIRMED"
    },
    {
        id: 4,
        name: "Arjun Mehta",
        email: "arjun.mehta@gmail.com",
        service: "Consultation",
        duration: "30 mins",
        date: "2026-12-29",
        time: "04:00 PM",
        token: "SV-1026",
        status: "CONFIRMED"
    },
    {
        id: 5,
        name: "Diya Nair",
        email: "diya.nair@gmail.com",
        service: "Follow-up",
        duration: "45 mins",
        date: "2026-12-30",
        time: "10:30 AM",
        token: "SV-1027",
        status: "CONFIRMED"
    },
    {
        id: 6,
        name: "Meera Iyer",
        email: "meera.iyer@gmail.com",
        service: "Consultation",
        duration: "30 mins",
        date: "2026-12-26",
        time: "11:00 AM",
        token: "SV-1029",
        status: "COMPLETED"
    },
    {
        id: 7,
        name: "Rahul Verma",
        email: "rahul.verma@gmail.com",
        service: "Follow-up",
        duration: "45 mins",
        date: "2026-12-26",
        time: "03:00 PM",
        token: "SV-1030",
        status: "COMPLETED"
    },
    {
        id: 8,
        name: "Karthik Reddy",
        email: "karthik.reddy@gmail.com",
        service: "Consultation",
        duration: "30 mins",
        date: "2026-12-25",
        time: "02:00 PM",
        token: "SV-1028",
        status: "CANCELLED"
    }
];

function Appointments() {
    const [appointments, setAppointments] = useState(initialAppointments);
    const [activeFilter, setActiveFilter] = useState("All");

    const today = "2026-12-28";

    const pendingAppointments = appointments.filter(
        (appointment) => appointment.status === "PENDING"
    );

    const stats = {
        today: appointments.filter(
            (appointment) =>
                appointment.date === today &&
                ["PENDING", "CONFIRMED"].includes(appointment.status)
        ).length,

        upcoming: appointments.filter(
            (appointment) =>
                appointment.date > today &&
                ["PENDING", "CONFIRMED"].includes(appointment.status)
        ).length,

        completed: appointments.filter(
            (appointment) => appointment.status === "COMPLETED"
        ).length,

        cancelled: appointments.filter(
            (appointment) => appointment.status === "CANCELLED"
        ).length
    };

    const updateAppointmentStatus = (id, status) => {
        setAppointments((previousAppointments) =>
            previousAppointments.map((appointment) =>
                appointment.id === id
                    ? { ...appointment, status }
                    : appointment
            )
        );
    };

    return (
        <ProviderLayout>
            <div className="provider-appointments-page">

                <div className="appointments-heading">
                    <div>
                        <h2>Appointments</h2>
                        <p>
                            Manage appointment requests and track your bookings.
                        </p>
                    </div>
                </div>

                <AppointmentStats stats={stats} />

                <AppointmentRequests
                    appointments={pendingAppointments}
                    onConfirm={(id) =>
                        updateAppointmentStatus(id, "CONFIRMED")
                    }
                    onReject={(id) =>
                        updateAppointmentStatus(id, "REJECTED")
                    }
                />

                <AppointmentFilters
                    activeFilter={activeFilter}
                    setActiveFilter={setActiveFilter}
                />

                <AllAppointments
                    appointments={appointments}
                    activeFilter={activeFilter}
                    today={today}
                    onComplete={(id) =>
                        updateAppointmentStatus(id, "COMPLETED")
                    }
                    onCancel={(id) =>
                        updateAppointmentStatus(id, "CANCELLED")
                    }
                />

            </div>
        </ProviderLayout>
    );
}

export default Appointments;