import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/auth/customerRegister.css";

function CustomerRegister() {
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        postal_code: "",
        password: "",
        confirmPassword: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const { confirmPassword, ...customerData } = formData;

            const response = await api.post(
                "/auth/customer/register",
                customerData
            );

            alert(response.data.message);
            navigate("/auth/login");

        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="customer-register-container">
            <div className="customer-register-card">

                <div className="customer-register-heading">
                    <h1>Shnoor Services</h1>
                    <h2>Create Customer Account</h2>
                    <p className="subtitle">
                        Register to discover and book services easily.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="customer-register-section">
                        <h3>Personal Information</h3>

                        <div className="customer-form-grid">

                            <div className="customer-form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="full_name"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                />
                            </div>

                            <div className="customer-form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    required
                                />
                            </div>

                            <div className="customer-form-group full-width">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    required
                                />
                            </div>

                        </div>
                    </div>

                    <div className="customer-register-section">
                        <h3>Address Information</h3>

                        <div className="customer-form-grid">

                            <div className="customer-form-group full-width">
                                <label>Street Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter your street address"
                                    required
                                />
                            </div>

                            <div className="customer-form-group">
                                <label>City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="Enter city"
                                    required
                                />
                            </div>

                            <div className="customer-form-group">
                                <label>State</label>
                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    placeholder="Enter state"
                                    required
                                />
                            </div>

                            <div className="customer-form-group full-width">
                                <label>Postal Code</label>
                                <input
                                    type="text"
                                    name="postal_code"
                                    value={formData.postal_code}
                                    onChange={handleChange}
                                    placeholder="Enter 6-digit postal code"
                                    maxLength={6}
                                    required
                                />
                            </div>

                        </div>
                    </div>

                    <div className="customer-register-section">
                        <h3>Account Security</h3>

                        <div className="customer-form-grid">

                            <div className="customer-form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create password"
                                    minLength={8}
                                    required
                                />
                            </div>

                            <div className="customer-form-group">
                                <label>Confirm Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    required
                                />
                            </div>

                        </div>
                    </div>

                    <button type="submit">
                        Create Account
                    </button>

                </form>

                <p className="register-text">
                    Already have an account?{" "}
                    <Link to="/auth/login">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default CustomerRegister;
