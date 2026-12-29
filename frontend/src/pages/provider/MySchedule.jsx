
import { useEffect, useState } from "react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import ScheduleHeader from "../../components/provider/myschedule/ScheduleHeader";
import ScheduleCalendar from "../../components/provider/myschedule/ScheduleCalendar";
import ScheduleStats from "../../components/provider/myschedule/ScheduleStats";
import SelectedDateAppointments from "../../components/provider/myschedule/SelectedDateAppointments";
import ScheduleAppointmentDetails from "../../components/provider/myschedule/ScheduleAppointmentDetails";
import api from "../../services/api";
import "../../styles/provider/mySchedule.css";

function getTodayIST() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const values = {};

    parts.forEach(part => {
        values[part.type] = part.value;
    });

    return `${values.year}-${values.month}-${values.day}`;
}

function getMonthDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    return new Date(year, month - 1, day);
}

function MySchedule() {
    const [selectedDate, setSelectedDate] = useState(getTodayIST());
    const [monthDate, setMonthDate] = useState(getMonthDate(getTodayIST()));
    const [appointments, setAppointments] = useState([]);
    const [unavailableDates, setUnavailableDates] = useState([]);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                setLoading(true);
                setError("");

                const year = monthDate.getFullYear();
                const month = String(monthDate.getMonth() + 1).padStart(2, "0");

                const response = await api.get("/provider/schedule", {
                    params: {
                        month: `${year}-${month}`
                    }
                });

                setAppointments(
                    response.data.data.appointments || []
                );

                setUnavailableDates(
                    response.data.data.unavailableDates || []
                );

            } catch (error) {
                console.error("Schedule error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load your schedule. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSchedule();
    }, [monthDate]);

    const handleMonthChange = (direction) => {
        setMonthDate(current => {
            const nextMonth = new Date(
                current.getFullYear(),
                current.getMonth() + direction,
                1
            );

            const year = nextMonth.getFullYear();
            const month = String(nextMonth.getMonth() + 1).padStart(2, "0");

            setSelectedDate(`${year}-${month}-01`);
            setSelectedAppointment(null);

            return nextMonth;
        });
    };

    const handleToday = () => {
        const today = getTodayIST();

        setSelectedDate(today);
        setMonthDate(getMonthDate(today));
        setSelectedAppointment(null);
    };

    const selectedDateAppointments = appointments.filter(
        appointment => appointment.appointment_date === selectedDate
    );

    return (
        <ProviderLayout>
            <div className="provider-schedule-page">

                <ScheduleHeader
                    monthDate={monthDate}
                    onMonthChange={handleMonthChange}
                    onToday={handleToday}
                />

                {error && (
                    <div className="schedule-error">
                        {error}
                    </div>
                )}

                <div className="schedule-main-grid">

                    <ScheduleCalendar
                        monthDate={monthDate}
                        selectedDate={selectedDate}
                        appointments={appointments}
                        unavailableDates={unavailableDates}
                        onSelectDate={(date) => {
                            setSelectedDate(date);
                            setSelectedAppointment(null);
                        }}
                    />

                    <div className="schedule-right-section">

                        <ScheduleStats
                            appointments={selectedDateAppointments}
                        />

                        {loading ? (
                            <div className="schedule-loading">
                                Loading appointments...
                            </div>
                        ) : (
                            <SelectedDateAppointments
                                selectedDate={selectedDate}
                                appointments={selectedDateAppointments}
                                onSelectAppointment={setSelectedAppointment}
                            />
                        )}

                    </div>
                </div>

                <ScheduleAppointmentDetails
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                />

            </div>
        </ProviderLayout>
    );
}

export default MySchedule;
