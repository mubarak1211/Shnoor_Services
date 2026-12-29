
import { Link } from "react-router-dom";
import {
    ArrowRight,
    CalendarCheck,
    Clock,
    ShieldCheck,
    UserRound,
    BriefcaseBusiness,
    Search,
    CheckCircle2
} from "lucide-react";

import "../styles/landingPage.css";

function LandingPage() {
    return (
        <div className="landing-page">

            <nav className="landing-navbar">
                <div className="landing-logo">
                    <CalendarCheck size={28} />
                    <h2>Shnoor Services</h2>
                </div>

                <div className="landing-nav-links">
                    <a href="#home">Home</a>
                    <a href="#services">How It Works</a>
                    <a href="#register">Get Started</a>
                </div>

                <Link to="/auth/login" className="landing-login-btn">
                    Login
                </Link>
            </nav>

            <section className="landing-hero" id="home">
                <div className="landing-hero-content">

                    <span className="landing-tag">
                        Your Services, Your Schedule
                    </span>

                    <h1>
                        Book Trusted Services
                        <span> With Ease.</span>
                    </h1>

                    <p>
                        Discover reliable service providers, schedule
                        appointments at your convenience, and manage
                        everything in one place with Shnoor Services.
                    </p>

                    <div className="landing-hero-actions">
                        <a href="#register" className="landing-primary-btn">
                            Get Started
                            <ArrowRight size={18} />
                        </a>

                        <a href="#services" className="landing-secondary-btn">
                            Explore How It Works
                        </a>
                    </div>

                    <div className="landing-hero-features">
                        <div>
                            <CheckCircle2 size={17} />
                            <span>Easy Booking</span>
                        </div>

                        <div>
                            <CheckCircle2 size={17} />
                            <span>Trusted Providers</span>
                        </div>

                        <div>
                            <CheckCircle2 size={17} />
                            <span>Simple Scheduling</span>
                        </div>
                    </div>

                </div>

                <div className="landing-hero-visual">
                    <div className="landing-visual-card">
                        <div className="landing-visual-icon">
                            <CalendarCheck size={36} />
                        </div>

                        <h3>Manage Your Appointments</h3>
                        <p>
                            Book, track and manage your service
                            appointments with ease.
                        </p>

                        <div className="landing-visual-info">
                            <div className="landing-info-icon">
                                <Clock size={20} />
                            </div>
                            <div>
                                <h4>Flexible Scheduling</h4>
                                <p>Choose a convenient time</p>
                            </div>
                        </div>

                        <div className="landing-visual-info">
                            <div className="landing-info-icon">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <h4>Reliable Services</h4>
                                <p>Connect with service providers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="landing-register-section" id="register">

                <div className="landing-section-heading">
                    <span>GET STARTED</span>
                    <h2>Choose How You Want to Join</h2>
                    <p>
                        Whether you need a service or want to offer one,
                        Shnoor Services makes it easy to get started.
                    </p>
                </div>

                <div className="landing-register-cards">

                    <div className="landing-register-card">
                        <div className="landing-card-icon">
                            <UserRound size={30} />
                        </div>

                        <h3>Join as a Customer</h3>

                        <p>
                            Find services, explore providers and book
                            appointments according to your schedule.
                        </p>

                        <ul>
                            <li>
                                <CheckCircle2 size={17} />
                                Browse available services
                            </li>
                            <li>
                                <CheckCircle2 size={17} />
                                Book appointments easily
                            </li>
                            <li>
                                <CheckCircle2 size={17} />
                                Track your bookings
                            </li>
                        </ul>

                        <Link
                            to="/auth/customer/register"
                            className="landing-card-btn"
                        >
                            Register as Customer
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="landing-register-card provider-card">
                        <div className="landing-card-icon">
                            <BriefcaseBusiness size={30} />
                        </div>

                        <h3>Join as a Service Provider</h3>

                        <p>
                            Grow your business, manage your availability
                            and handle customer appointments.
                        </p>

                        <ul>
                            <li>
                                <CheckCircle2 size={17} />
                                Showcase your services
                            </li>
                            <li>
                                <CheckCircle2 size={17} />
                                Manage your appointments
                            </li>
                            <li>
                                <CheckCircle2 size={17} />
                                Control your availability
                            </li>
                        </ul>

                        <Link
                            to="/auth/provider/register"
                            className="landing-card-btn"
                        >
                            Register as Provider
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                </div>
            </section>

            <section className="landing-how-section" id="services">

                <div className="landing-section-heading">
                    <span>HOW IT WORKS</span>
                    <h2>Simple Steps to Get Started</h2>
                    <p>
                        Getting started with Shnoor Services is simple
                        and convenient.
                    </p>
                </div>

                <div className="landing-how-cards">

                    <div className="landing-how-card">
                        <div className="landing-how-icon">
                            <UserRound size={26} />
                        </div>
                        <h3>Create an Account</h3>
                        <p>
                            Register as a customer or service provider
                            to get started.
                        </p>
                    </div>

                    <div className="landing-how-card">
                        <div className="landing-how-icon">
                            <Search size={26} />
                        </div>
                        <h3>Find a Service</h3>
                        <p>
                            Explore available services and choose
                            the provider you need.
                        </p>
                    </div>

                    <div className="landing-how-card">
                        <div className="landing-how-icon">
                            <CalendarCheck size={26} />
                        </div>
                        <h3>Book an Appointment</h3>
                        <p>
                            Select a suitable date and time to
                            schedule your appointment.
                        </p>
                    </div>

                </div>
            </section>

            <section className="landing-cta-section">
                <h2>Ready to Get Started?</h2>
                <p>
                    Create your account and experience a simpler
                    way to manage service appointments.
                </p>

                <a href="#register">
                    Create Your Account
                    <ArrowRight size={18} />
                </a>
            </section>

            <footer className="landing-footer">
                <div className="landing-footer-content">
                    <div className="landing-logo">
                        <CalendarCheck size={25} />
                        <h2>Shnoor Services</h2>
                    </div>

                    <p>
                        Making service appointments simple and convenient.
                    </p>

                    <span>
                        © 2026 Shnoor Services. All rights reserved.
                    </span>
                </div>
            </footer>

        </div>
    );
}

export default LandingPage;
