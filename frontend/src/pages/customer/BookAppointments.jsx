
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CustomerLayout from "../../components/customer/CustomerLayout";
import BookingForm from "../../components/customer/book_appointment/BookingForm";
import BookingSummary from "../../components/customer/book_appointment/BookingSummary";
import BookingSuccess from "../../components/customer/book_appointment/BookingSuccess";
import api from "../../services/api";
import "../../styles/customer/bookAppointment.css";

function BookAppointment() {
    const [searchParams] = useSearchParams();

    const [categories, setCategories] = useState([]);
    const [providers, setProviders] = useState([]);
    const [slots, setSlots] = useState([]);

    const [category, setCategory] = useState("");
    const [provider, setProvider] = useState(
        searchParams.get("providerId") || ""
    );
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [customerNote, setCustomerNote] = useState("");

    const [loadingCategories, setLoadingCategories] = useState(false);
    const [loadingProviders, setLoadingProviders] = useState(false);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [booking, setBooking] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);

    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata"
    }).format(new Date());

    // Fetch categories and providers.
    useEffect(() => {
        const fetchCategoriesAndProviders = async () => {
            try {
                setLoadingCategories(true);
                setLoadingProviders(true);

                const response = await api.get("/customer/services");

                const categoryList =
                    response.data.data.categories || [];

                const providerList =
                    response.data.data.providers || [];

                setCategories(categoryList);
                setProviders(providerList);

                const selectedProviderId =
                    searchParams.get("providerId");

                if (selectedProviderId) {
                    const matchingProvider = providerList.find(
                        (item) =>
                            String(item.id) === String(selectedProviderId)
                    );

                    if (matchingProvider) {
                        setCategory(String(matchingProvider.category_id));
                        setProvider(String(matchingProvider.id));
                    }
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load categories and providers."
                );
            } finally {
                setLoadingCategories(false);
                setLoadingProviders(false);
            }
        };

        fetchCategoriesAndProviders();
    }, []);

    // Fetch the provider's unbooked slots for the selected date.
    useEffect(() => {
        if (!provider || !date) {
            setSlots([]);
            return;
        }

        let cancelled = false;

        const fetchAvailableSlots = async () => {
            try {
                setLoadingSlots(true);
                setError("");
                setTime("");
                setSlots([]);

                const response = await api.get(
                    "/appointments/availability",
                    {
                        params: {
                            provider_id: Number(provider),
                            date: date
                        }
                    }
                );

                if (!cancelled) {
                    setSlots(response.data.slots || []);
                }
            } catch (error) {
                if (!cancelled) {
                    setSlots([]);
                    setError(
                        error.response?.data?.message ||
                        "Failed to load available slots."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoadingSlots(false);
                }
            }
        };

        fetchAvailableSlots();

        return () => {
            cancelled = true;
        };
    }, [provider, date]);

    const filteredProviders = providers.filter(
        (item) =>
            String(item.category_id) === String(category)
    );

    const selectedProvider = providers.find(
        (item) => String(item.id) === String(provider)
    );

    const selectedCategory = categories.find(
        (item) => String(item.id) === String(category)
    );

    const handleCategoryChange = (value) => {
        setCategory(value);
        setProvider("");
        setDate("");
        setTime("");
        setSlots([]);
        setLoadingSlots(false);
        setError("");
        setSuccess(null);
    };

    const handleProviderChange = (value) => {
        setProvider(value);
        setDate("");
        setTime("");
        setSlots([]);
        setLoadingSlots(false);
        setError("");
        setSuccess(null);
    };

    const handleDateChange = (value) => {
        setDate(value);
        setTime("");
        setSlots([]);
        setError("");
        setSuccess(null);
    };

    const handleBookAnother = () => {
        setCategory("");
        setProvider("");
        setDate("");
        setTime("");
        setCustomerNote("");
        setSlots([]);
        setError("");
        setSuccess(null);
    };

    // Create appointment.
    const handleBooking = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess(null);

        if (!provider || !date || !time) {
            setError("Please select a provider, date and time slot.");
            return;
        }

        try {
            setBooking(true);

            const response = await api.post("/appointments", {
                provider_id: Number(provider),
                appointment_start: time,
                customer_note: customerNote
            });

            setSuccess(response.data.appointment);
            setTime("");
            setCustomerNote("");

            try {
                const slotsResponse = await api.get(
                    "/appointments/availability",
                    {
                        params: {
                            provider_id: Number(provider),
                            date
                        }
                    }
                );

                setSlots(slotsResponse.data.slots || []);
            } catch {
                setSlots((currentSlots) =>
                    currentSlots.filter(
                        (slot) =>
                            new Date(slot.slot_start).getTime() !==
                            new Date(time).getTime()
                    )
                );
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to book appointment."
            );
        } finally {
            setBooking(false);
        }
    };

    if (success) {
        return (
            <CustomerLayout>
                <div className="book-appointment-page">
                    <BookingSuccess
                        appointment={success}
                        provider={
                            selectedProvider?.full_name ||
                            selectedProvider?.business_name ||
                            "your provider"
                        }
                        category={selectedCategory?.name || "Selected category"}
                        onBookAnother={handleBookAnother}
                    />
                </div>
            </CustomerLayout>
        );
    }

    return (
        <CustomerLayout>
            <div className="book-appointment-page">

                <div className="booking-heading">
                    <h2>Book Appointment</h2>
                    <p>
                        Choose a category and provider, then pick an open slot.
                    </p>
                </div>

                <div className="booking-content">

                    <BookingForm
                        categories={categories}
                        providers={filteredProviders}
                        category={category}
                        setCategory={handleCategoryChange}
                        provider={provider}
                        setProvider={handleProviderChange}
                        slots={slots}
                        date={date}
                        setDate={handleDateChange}
                        time={time}
                        setTime={setTime}
                        customerNote={customerNote}
                        setCustomerNote={setCustomerNote}
                        loadingCategories={loadingCategories}
                        loadingProviders={loadingProviders}
                        loadingSlots={loadingSlots}
                        booking={booking}
                        error={error}
                        onSubmit={handleBooking}
                        minDate={today}
                    />

                    <BookingSummary
                        category={selectedCategory?.name || ""}
                        provider={
                            selectedProvider?.full_name ||
                            selectedProvider?.business_name ||
                            ""
                        }
                        date={date}
                        time={time}
                        appointment={success}
                    />

                </div>
            </div>
        </CustomerLayout>
    );
}

export default BookAppointment;
