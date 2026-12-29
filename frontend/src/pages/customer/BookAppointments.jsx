import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CustomerLayout from "../../components/customer/CustomerLayout";
import BookingForm from "../../components/customer/book_appointment/BookingForm";
import BookingSummary from "../../components/customer/book_appointment/BookingSummary";
import api from "../../services/api";
import "../../styles/customer/bookAppointment.css";

function BookAppointment() {
    const [searchParams] = useSearchParams();

    const [categories, setCategories] = useState([]);
    const [providers, setProviders] = useState([]);
    const [services, setServices] = useState([]);
    const [slots, setSlots] = useState([]);

    const [category, setCategory] = useState("");
    const [provider, setProvider] = useState(searchParams.get("providerId") || "");
    const [service, setService] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [customerNote, setCustomerNote] = useState("");

    const [loadingCategories, setLoadingCategories] = useState(false);
    const [loadingProviders, setLoadingProviders] = useState(false);
    const [loadingServices, setLoadingServices] = useState(false);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [booking, setBooking] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);

    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata"
    }).format(new Date());

    useEffect(() => {
        const fetchCategoriesAndProviders = async () => {
            try {
                setLoadingCategories(true);
                setLoadingProviders(true);

                const response = await api.get("/customer/services");

                const categoryList = response.data.data.categories || [];
                const providerList = response.data.data.providers || [];

                setCategories(categoryList);
                setProviders(providerList);

                const selectedProvider = searchParams.get("providerId");

                const matchingProvider = providerList.find(
                    (item) => String(item.id) === selectedProvider
                );

                if (matchingProvider) {
                    setCategory(String(matchingProvider.category_id));
                    setProvider(String(matchingProvider.id));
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

    const filteredProviders = providers.filter(
        (item) => String(item.category_id) === String(category)
    );

    const selectedProvider = providers.find(
        (item) => String(item.id) === String(provider)
    );

    const selectedCategory = categories.find(
        (item) => String(item.id) === String(category)
    );

    const selectedService = services.find(
        (item) => String(item.provider_service_id) === String(service)
    );

    const selectedSlot = slots.find(
        (slot) => slot.slot_start === time
    );

    const handleCategoryChange = (value) => {
        setCategory(value);
        setProvider("");
        setServices([]);
        setService("");
        setDate("");
        setTime("");
        setSlots([]);
        setError("");
        setSuccess(null);
    };

    const handleProviderChange = (value) => {
        setProvider(value);
        setServices([]);
        setService("");
        setDate("");
        setTime("");
        setSlots([]);
        setError("");
        setSuccess(null);
    };

    const handleBooking = async () => {
        setError(
            "Appointment booking will be connected after completing category and provider selection."
        );
    };

    return (
        <CustomerLayout>
            <div className="book-appointment-page">

                <div className="booking-heading">
                    <h2>Book Appointment</h2>
                    <p>Choose your service category and preferred provider.</p>
                </div>

                <div className="booking-content">

                    <BookingForm
                        categories={categories}
                        providers={filteredProviders}
                        category={category}
                        setCategory={handleCategoryChange}
                        provider={provider}
                        setProvider={handleProviderChange}
                        services={services}
                        slots={slots}
                        service={service}
                        setService={setService}
                        date={date}
                        setDate={setDate}
                        time={time}
                        setTime={setTime}
                        customerNote={customerNote}
                        setCustomerNote={setCustomerNote}
                        loadingCategories={loadingCategories}
                        loadingProviders={loadingProviders}
                        loadingServices={loadingServices}
                        loadingSlots={loadingSlots}
                        booking={booking}
                        error={error}
                        onSubmit={handleBooking}
                        minDate={today}
                    />

                    <BookingSummary
                        category={selectedCategory?.name || ""}
                        provider={selectedProvider?.full_name || ""}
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