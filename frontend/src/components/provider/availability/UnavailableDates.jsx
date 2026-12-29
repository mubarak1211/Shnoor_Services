import { useState } from "react";
import { CalendarOff, Plus, Trash2 } from "lucide-react";
import api from "../../../services/api";

function UnavailableDates({
    unavailableDates,
    setUnavailableDates,
    setError,
    setMessage
}) {
    const [date, setDate] = useState("");
    const [reason, setReason] = useState("");
    const [adding, setAdding] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata"
    }).format(new Date());

    const handleAddDate = async () => {
        setError("");
        setMessage("");

        if (!date) {
            setError("Please select an unavailable date.");
            return;
        }

        if (date < today) {
            setError("Please select today or a future date.");
            return;
        }

        if (unavailableDates.some((item) => item.date === date)) {
            setError("This date is already marked unavailable.");
            return;
        }

        try {
            setAdding(true);

            const response = await api.post("/provider/unavailability", {
                date,
                reason
            });

            const item = response.data.data.unavailableDate;

            setUnavailableDates((previous) => [
                ...previous,
                {
                    id: item.id,
                    date,
                    reason: item.reason || "Not available"
                }
            ]);

            setDate("");
            setReason("");
            setMessage(response.data.message);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to add unavailable date."
            );
        } finally {
            setAdding(false);
        }
    };

    const handleRemoveDate = async (id) => {
        setError("");
        setMessage("");

        try {
            setDeletingId(id);

            const response = await api.delete(
                `/provider/unavailability/${id}`
            );

            setUnavailableDates((previous) =>
                previous.filter((item) => item.id !== id)
            );

            setMessage(response.data.message);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to remove unavailable date."
            );
        } finally {
            setDeletingId(null);
        }
    };

    const formatDate = (value) => {
        return new Date(`${value}T00:00:00`).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );
    };

    return (
        <div className="unavailable-dates-card">

            <div className="availability-card-heading">
                <div className="availability-icon">
                    <CalendarOff size={19} />
                </div>

                <div>
                    <h3>Unavailable Dates</h3>
                    <p>
                        Manage your leaves and days when you cannot accept
                        bookings.
                    </p>
                </div>
            </div>

            <div className="unavailable-date-form">

                <div className="unavailable-field">
                    <label>Unavailable Date</label>

                    <input
                        type="date"
                        min={today}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>

                <div className="unavailable-field">
                    <label>Reason</label>

                    <input
                        type="text"
                        placeholder="Enter reason (optional)"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                    />
                </div>

                <button
                    type="button"
                    className="add-unavailable-btn"
                    onClick={handleAddDate}
                    disabled={adding}
                >
                    <Plus size={17} />
                    {adding ? "Adding..." : "Add Date"}
                </button>

            </div>

            <div className="unavailable-list">

                {unavailableDates.length === 0 ? (
                    <div className="empty-unavailable">
                        <CalendarOff size={24} />
                        <p>No unavailable dates added.</p>
                    </div>
                ) : (
                    unavailableDates.map((item) => (
                        <div
                            className="unavailable-date-item"
                            key={item.id}
                        >
                            <div>
                                <strong>{formatDate(item.date)}</strong>
                                <span>{item.reason}</span>
                            </div>

                            <button
                                type="button"
                                onClick={() => handleRemoveDate(item.id)}
                                disabled={deletingId === item.id}
                                aria-label="Remove unavailable date"
                            >
                                <Trash2 size={17} />
                            </button>
                        </div>
                    ))
                )}

            </div>

        </div>
    );
}

export default UnavailableDates;