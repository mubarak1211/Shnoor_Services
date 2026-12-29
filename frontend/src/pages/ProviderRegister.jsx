import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/auth/providerRegister.css";

function ProviderRegister() {
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        category_id: "",
        business_name: "",
        description: "",
        address: "",
        city: "",
        state: "",
        postal_code: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [categories, setCategories] = useState([]);
    const [categoriesLoading, setCategoriesLoading] = useState(true);
    const [categoryError, setCategoryError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get("/auth/categories/active");
                setCategories(response.data.categories || []);
            } catch (error) {
                console.error("Category loading error:", error);
                setCategoryError("Unable to load service categories.");
            } finally {
                setCategoriesLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const validateField = (name, value, data = formData) => {
        switch (name) {
            case "full_name":
                if (!value.trim()) return "Full name is required";
                if (value.trim().length < 3)
                    return "Full name must contain at least 3 characters";
                return "";

            case "email":
                if (!value.trim()) return "Email is required";
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                    return "Enter a valid email address";
                return "";

            case "phone":
                if (!value.trim()) return "Phone number is required";
                if (!/^[0-9]{10}$/.test(value))
                    return "Enter a valid 10-digit mobile number";
                return "";

            case "category_id":
                if (!value) return "Please select a service category";
                return "";

            case "description":
                if (!value.trim()) return "Service description is required";
                return "";

            case "address":
                if (!value.trim()) return "Address is required";
                return "";

            case "city":
                if (!value.trim()) return "City is required";
                return "";

            case "state":
                if (!value.trim()) return "State is required";
                return "";

            case "postal_code":
                if (!/^[0-9]{6}$/.test(value))
                    return "Enter a valid 6-digit postal code";
                return "";

            case "password":
                if (!value) return "Password is required";
                if (value.length < 8)
                    return "Password must contain at least 8 characters";
                return "";

            case "confirmPassword":
                if (!value) return "Please confirm your password";
                if (value !== data.password)
                    return "Passwords do not match";
                return "";

            default:
                return "";
        }
    };

    const validateForm = () => {
        const newErrors = {};

        Object.keys(formData).forEach((name) => {
            const error = validateField(name, formData[name]);

            if (error) {
                newErrors[name] = error;
            }
        });

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        const updatedData = {
            ...formData,
            [name]: value
        };

        setFormData(updatedData);

        setErrors((prev) => ({
            ...prev,
            [name]: validateField(name, value, updatedData),
            ...(name === "password" && updatedData.confirmPassword
                ? {
                    confirmPassword: validateField(
                        "confirmPassword",
                        updatedData.confirmPassword,
                        updatedData
                    )
                }
                : {})
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setSubmitting(true);

            const { confirmPassword, ...userData } = formData;

            const response = await api.post(
                "/auth/provider/register",
                {
                    ...userData,
                    category_id: Number(userData.category_id)
                }
            );

            alert(response.data.message || "Registration successful!");
            navigate("/auth/login");

        } catch (error) {
            console.error("Provider registration error:", error);

            const responseData = error.response?.data;

            if (responseData?.errors) {
                alert(responseData.errors.join("\n"));
            } else {
                alert(
                    responseData?.message ||
                    "Registration failed. Please try again."
                );
            }
        } finally {
            setSubmitting(false);
        }
    };

    const fieldError = (name) =>
        errors[name] ? (
            <small className="error-message">{errors[name]}</small>
        ) : null;

    return (
        <div className="provider-register-container">
            <div className="provider-register-card">

                <div className="provider-register-heading">
                    <h1>Shnoor Services</h1>
                    <h2>Create Service Provider Account</h2>
                    <p className="subtitle">
                        Register your business and start offering your services.
                    </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>

                    <div className="provider-register-section">
                        <h3>Personal Information</h3>

                        <div className="provider-form-grid">

                            <div className="provider-form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="full_name"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    className={errors.full_name ? "invalid" : ""}
                                />
                                {fieldError("full_name")}
                            </div>

                            <div className="provider-form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter 10-digit mobile number"
                                    maxLength={10}
                                    className={errors.phone ? "invalid" : ""}
                                />
                                {fieldError("phone")}
                            </div>

                            <div className="provider-form-group full-width">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    className={errors.email ? "invalid" : ""}
                                />
                                {fieldError("email")}
                            </div>

                        </div>
                    </div>

                    <div className="provider-register-section">
                        <h3>Business Information</h3>

                        <div className="provider-form-grid">

                            <div className="provider-form-group">
                                <label>Service Category</label>

                                <select
                                    name="category_id"
                                    value={formData.category_id}
                                    onChange={handleChange}
                                    disabled={categoriesLoading || categories.length === 0}
                                    className={errors.category_id ? "invalid" : ""}
                                >
                                    <option value="">
                                        {categoriesLoading
                                            ? "Loading categories..."
                                            : categories.length === 0
                                                ? "No categories available"
                                                : "Select Category"}
                                    </option>

                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                {fieldError("category_id")}

                                {categoryError && (
                                    <small className="error-message">
                                        {categoryError}
                                    </small>
                                )}
                            </div>

                            <div className="provider-form-group">
                                <label>
                                    Business Name <span>(Optional)</span>
                                </label>

                                <input
                                    type="text"
                                    name="business_name"
                                    value={formData.business_name}
                                    onChange={handleChange}
                                    placeholder="Enter business name"
                                />
                            </div>

                            <div className="provider-form-group full-width">
                                <label>Service Description</label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe the services you provide"
                                    rows="3"
                                    className={errors.description ? "invalid" : ""}
                                />
                                {fieldError("description")}
                            </div>

                        </div>
                    </div>

                    <div className="provider-register-section">
                        <h3>Address Information</h3>

                        <div className="provider-form-grid">

                            <div className="provider-form-group full-width">
                                <label>Street Address</label>

                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter your business address"
                                    className={errors.address ? "invalid" : ""}
                                />
                                {fieldError("address")}
                            </div>

                            <div className="provider-form-group">
                                <label>City</label>

                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="Enter city"
                                    className={errors.city ? "invalid" : ""}
                                />
                                {fieldError("city")}
                            </div>

                            <div className="provider-form-group">
                                <label>State</label>

                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    placeholder="Enter state"
                                    className={errors.state ? "invalid" : ""}
                                />
                                {fieldError("state")}
                            </div>

                            <div className="provider-form-group full-width">
                                <label>Postal Code</label>

                                <input
                                    type="text"
                                    name="postal_code"
                                    value={formData.postal_code}
                                    onChange={handleChange}
                                    placeholder="Enter 6-digit postal code"
                                    maxLength={6}
                                    className={errors.postal_code ? "invalid" : ""}
                                />
                                {fieldError("postal_code")}
                            </div>

                        </div>
                    </div>

                    <div className="provider-register-section">
                        <h3>Account Security</h3>

                        <div className="provider-form-grid">

                            <div className="provider-form-group">
                                <label>Password</label>

                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create password"
                                    className={errors.password ? "invalid" : ""}
                                />
                                {fieldError("password")}
                            </div>

                            <div className="provider-form-group">
                                <label>Confirm Password</label>

                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    className={errors.confirmPassword ? "invalid" : ""}
                                />
                                {fieldError("confirmPassword")}
                            </div>

                        </div>
                    </div>

                    <button
                        type="submit"
                        className="provider-register-btn"
                        disabled={
                            categoriesLoading ||
                            categories.length === 0 ||
                            submitting
                        }
                    >
                        {submitting ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="provider-register-text">
                    Already have an account?{" "}
                    <Link to="/auth/login">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default ProviderRegister;