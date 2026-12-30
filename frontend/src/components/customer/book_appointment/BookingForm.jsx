import {
    CalendarDays,
    Clock,
    UserRound,
    Stethoscope
} from "lucide-react";

function formatTime(slot) {
    return new Date(slot).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

function BookingForm({
    categories,
    providers,
    category,
    setCategory,
    provider,
    setProvider,
    slots,
    date,
    setDate,
    time,
    setTime,
    customerNote,
    setCustomerNote,
    loadingCategories,
    loadingProviders,
    loadingSlots,
    booking,
    error,
    onSubmit,
    minDate
}) {
    return (
        <div className="booking-form-card">

            <div className="booking-section-heading">
                <h3>Appointment Details</h3>
                <p>Choose a category, provider, date, and an open time slot.</p>
            </div>

            <div className="booking-field">
                <label>
                    <Stethoscope size={16} />
                    Select Category
                </label>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    disabled={loadingCategories}
                >
                    <option value="">
                        {loadingCategories
                            ? "Loading categories..."
                            : "Choose a category"}
                    </option>

                    {categories.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="booking-field">
                <label>
                    <UserRound size={16} />
                    Select Provider
                </label>

                <select
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    disabled={!category || loadingProviders}
                >
                    <option value="">
                        {!category
                            ? "Select a category first"
                            : loadingProviders
                                ? "Loading providers..."
                                : providers.length === 0
                                    ? "No providers available"
                                    : "Choose a provider"}
                    </option>

                    {providers.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.full_name || item.business_name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="booking-field">
                <label>
                    <CalendarDays size={16} />
                    Appointment Date
                </label>

                <input
                    type="date"
                    value={date}
                    min={minDate}
                    onChange={(e) => setDate(e.target.value)}
                    disabled={!provider}
                />
            </div>

            <div className="booking-field">
                <label>
                    <Clock size={16} />
                    Available Time Slots
                </label>

                <div className="time-slots">

                    {loadingSlots && <p>Loading available slots...</p>}

                    {!loadingSlots && date && slots.length === 0 && (
                        <p>No available slots for this date.</p>
                    )}

                    {!date && (
                        <p>Select a date to view available slots.</p>
                    )}

                    {!loadingSlots && slots.map((slot) => (
                        <button
                            type="button"
                            key={slot.slot_start}
                            className={
                                time === slot.slot_start ? "selected" : ""
                            }
                            onClick={() => setTime(slot.slot_start)}
                            disabled={booking}
                        >
                            {formatTime(slot.slot_start)} - {formatTime(slot.slot_end)}
                        </button>
                    ))}

                </div>
            </div>

            <div className="booking-field">
                <label>Additional Notes (Optional)</label>

                <textarea
                    placeholder="Describe your concern or any additional information..."
                    rows="4"
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                />
            </div>

            {error && <p className="booking-error">{error}</p>}

            <button
                type="button"
                className="confirm-booking-btn"
                onClick={onSubmit}
                disabled={booking || !provider || !date || !time}
            >
                {booking ? "Sending request..." : "Request Appointment"}
            </button>

        </div>
    );
}

export default BookingForm;
