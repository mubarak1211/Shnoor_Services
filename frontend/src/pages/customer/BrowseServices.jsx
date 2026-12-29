
import { useEffect, useState } from "react";
import {
    Stethoscope,
    Sparkles,
    HeartPulse,
    BriefcaseBusiness,
    Wrench,
    Users
} from "lucide-react";

import CustomerLayout from "../../components/customer/CustomerLayout";
import api from "../../services/api";

import ServicesHeading from "../../components/customer/browse_services/ServicesHeading";
import ServiceCategories from "../../components/customer/browse_services/ServiceCategories";
import ServicesList from "../../components/customer/browse_services/ServicesList";

import "../../styles/customer/browseServices.css";

function BrowseServices() {
    const [categories, setCategories] = useState([]);
    const [providers, setProviders] = useState([]);
    const [activeCategory, setActiveCategory] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await api.get("/customer/services");

                setCategories(response.data.data.categories);
                setProviders(response.data.data.providers);
            } catch (error) {
                console.error("Providers error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load providers"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    const getCategoryStyle = (categoryName = "") => {
        const category = categoryName.toLowerCase();

        if (category.includes("health") || category.includes("medical")) {
            return { icon: Stethoscope, color: "purple" };
        }

        if (category.includes("beauty") || category.includes("skin")) {
            return { icon: Sparkles, color: "pink" };
        }

        if (category.includes("wellness") || category.includes("fitness")) {
            return { icon: HeartPulse, color: "green" };
        }

        if (category.includes("labour") || category.includes("labor")) {
            return { icon: Wrench, color: "orange" };
        }

        if (category.includes("worker") || category.includes("clean")) {
            return { icon: Users, color: "blue" };
        }

        return { icon: BriefcaseBusiness, color: "purple" };
    };

    const formattedProviders = (providers || []).map((provider) => {
        const style = getCategoryStyle(provider.category_name);

        return {
            ...provider,
            icon: style.icon,
            color: style.color
        };
    });

    const filteredProviders = activeCategory === "all"
        ? formattedProviders
        : formattedProviders.filter(
            (provider) =>
                String(provider.category_id) === String(activeCategory)
        );

    return (
        <CustomerLayout>
            <div className="browse-services-page">
                <ServicesHeading />

                <ServiceCategories
                    categories={categories}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                />

                {loading ? (
                    <p>Loading providers...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <ServicesList providers={filteredProviders} />
                )}
            </div>
        </CustomerLayout>
    );
}

export default BrowseServices;
