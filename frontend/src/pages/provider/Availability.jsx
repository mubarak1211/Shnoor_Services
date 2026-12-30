
import { useEffect, useState } from "react";
import { CalendarDays, Clock, Info } from "lucide-react";
import ProviderLayout from "../../components/provider/ProviderLayout";
import WorkingDays from "../../components/provider/availability/WorkingDays";
import WorkingHours from "../../components/provider/availability/WorkingHours";
import UnavailableDates from "../../components/provider/availability/UnavailableDates";
import api from "../../services/api";
import "../../styles/provider/availability.css";

const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

function Availability() {
    const [workingDays, setWorkingDays] = useState([]);
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("17:00");
    const [slotDuration, setSlotDuration] = useState(60);
    const [unavailableDates, setUnavailableDates] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchAvailability = async () => {
            try {
                const response = await api.get("/provider/availability");
                const data = response.data.data;

                const records = data.workingDays || [];

                setWorkingDays(
                    records
                        .filter((item) => item.is_available)
                        .map((item) => Number(item.day_of_week))
                );

                if (records.length > 0) {
                    setStartTime(records[0].start_time.slice(0, 5));
                    setEndTime(records[0].end_time.slice(0, 5));
                }

                if (data.slotDurationMinutes) {
                    setSlotDuration(Number(data.slotDurationMinutes));
                }

                setUnavailableDates(
                    (data.unavailableDates || []).map((item) => ({
                        id: item.id,
                        date: new Intl.DateTimeFormat("en-CA", {
                            timeZone: "Asia/Kolkata"
                        }).format(new Date(item.start_at)),
                        reason: item.reason || "Not available"
                    }))
                );
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load availability."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAvailability();
    }, []);

    const handleSave = async () => {
        setError("");
        setMessage("");

        if (workingDays.length === 0) {
            setError("Please select at least one working day.");
            return;
        }

        if (startTime >= endTime) {
            setError("Ending time must be later than starting time.");
            return;
        }

        try {
            setSaving(true);

            const response = await api.put("/provider/availability", {
                workingDays,
                startTime,
                endTime,
                slotDurationMinutes: slotDuration
            });

            setMessage(response.data.message);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update availability."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <ProviderLayout>
                <div className="provider-availability-page">
                    <p>Loading availability...</p>
                </div>
            </ProviderLayout>
        );
    }

    return (
        <ProviderLayout>
            <div className="provider-availability-page">

                <div className="availability-heading">
                    <div>
                        <h2>Availability Management</h2>
                        <p>
                            Manage your working days and available appointment
                            time slots.
                        </p>
                    </div>

                    <button
                        className="save-availability-btn"
                        onClick={handleSave}
                        disabled={saving}
                    >
                        <CalendarDays size={17} />
                        {saving ? "Saving..." : "Save Availability"}
                    </button>
                </div>

                <div className="availability-grid">

                    <div className="availability-main-card">
                        <WorkingDays
                            workingDays={workingDays.map(
                                (day) => dayNames[day]
                            )}
                            setWorkingDays={(days) =>
                                setWorkingDays(
                                    days.map((day) => dayNames.indexOf(day))
                                )
                            }
                        />

                        <WorkingHours
                            startTime={startTime}
                            setStartTime={setStartTime}
                            endTime={endTime}
                            setEndTime={setEndTime}
                            slotDuration={slotDuration}
                        />
                    </div>

                    <div className="availability-side-card">

                        <div className="availability-card-heading">
                            <div className="availability-icon">
                                <Clock size={19} />
                            </div>

                            <div>
                                <h3>Appointment Duration</h3>
                                <p>
                                    Choose the duration of each appointment slot.
                                </p>
                            </div>
                        </div>

                        <div className="duration-options">
                            <button
                                type="button"
                                className={`duration-option ${
                                    slotDuration === 30 ? "active" : ""
                                }`}
                                onClick={() => setSlotDuration(30)}
                            >
                                <strong>30 Minutes</strong>
                                <span>Half-hour slots</span>
                            </button>

                            <button
                                type="button"
                                className={`duration-option ${
                                    slotDuration === 60 ? "active" : ""
                                }`}
                                onClick={() => setSlotDuration(60)}
                            >
                                <strong>1 Hour</strong>
                                <span>Hourly slots</span>
                            </button>
                        </div>

                        <div className="duration-display">
                            <Clock size={19} />
                            <strong>
                                {slotDuration === 30 ? "30 Minutes" : "1 Hour"}
                            </strong>
                            <span>Per appointment</span>
                        </div>

                        <div className="availability-info">
                            <Info size={18} />
                            <p>
                                Customers can book available{" "}
                                {slotDuration === 30
                                    ? "30-minute"
                                    : "one-hour"}{" "}
                                slots within your working hours. Booked
                                appointments and unavailable dates will be
                                excluded.
                            </p>
                        </div>

                    </div>
                </div>

                <UnavailableDates
                    unavailableDates={unavailableDates}
                    setUnavailableDates={setUnavailableDates}
                    setError={setError}
                    setMessage={setMessage}
                />

                {error && (
                    <div className="availability-message error">
                        {error}
                    </div>
                )}

                {message && (
                    <div className="availability-message success">
                        {message}
                    </div>
                )}

            </div>
        </ProviderLayout>
    );
}

export default Availability;
