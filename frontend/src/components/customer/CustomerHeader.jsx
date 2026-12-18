import {Menu,Search,Bell,UserRound,ArrowRight,ChevronDown,Settings,LogOut} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function CustomerHeader({sidebarOpen,setSidebarOpen}){

    const [search, setSearch] = useState("");
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const profileRef = useRef(null);
    const notificationRef = useRef(null);

    const handleSubmit = (e)=>{
        e.preventDefault();

        console.log("Search:", search);
    };

    const handleLogout = async()=>{
        await logout();
        navigate("/auth/login");
    };

    useEffect(() => {
        const handleClickOutside = (e)=>{

            if (
                profileRef.current &&
                !profileRef.current.contains(e.target) &&
                notificationRef.current &&
                !notificationRef.current.contains(e.target)
            ) {
                setProfileOpen(false);
                setNotificationOpen(false);
            }

        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, []);

    return (
        <header className={`customer-header ${sidebarOpen ? "header-sidebar-open" : ""}`}>

            <div className="header-left">

                <button
                    type="button"
                    className="customer-menu-btn"
                    onClick={() => setSidebarOpen(true)}
                >
                    <Menu size={22} />
                </button>

                <div className="header-title">
                    <h2>Customer Dashboard</h2>
                    <p>{`Welcome back, ${user.full_name}`}</p>
                </div>

            </div>

            <form className="header-search" onSubmit={handleSubmit}>

                <Search size={19} />

                <input
                    type="text"
                    placeholder="Search services or providers..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit" className="customer-search-btn">
                    <ArrowRight size={19} />
                </button>

            </form>

            <div className="header-right">

                <div className="notification-wrapper" ref={notificationRef}>

                    <button
                        type="button"
                        className="notification-btn"
                        onClick={() => {
                            setNotificationOpen(!notificationOpen);
                            setProfileOpen(false);
                        }}
                    >
                        <Bell size={21} />
                    </button>

                    {notificationOpen && (
                        <div className="notification-dropdown">

                            <div className="notification-header">
                                <h4>Notifications</h4>
                                <span>0 New</span>
                            </div>

                            <div className="notification-divider"></div>

                            <div className="notification-empty">

                                <div className="notification-empty-icon">
                                    <Bell size={27} />
                                </div>

                                <h4>No notifications right now</h4>

                                <p>
                                    You're all caught up! We'll notify you
                                    when something arrives.
                                </p>

                            </div>

                        </div>
                    )}

                </div>

                <div className="customer-user" ref={profileRef}>

                    <button
                        type="button"
                        className="customer-profile-btn"
                        onClick={() => {
                            setProfileOpen(!profileOpen);
                            setNotificationOpen(false);
                        }}
                    >

                        <div className="user-avatar">
                            <UserRound size={20} />
                        </div>

                        <div className="customer-user-info">
                            <h4>{user.full_name}</h4>
                            <p>Customer</p>
                        </div>

                        <ChevronDown
                            size={16}
                            style={{
                                transform: profileOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transition: "transform 0.2s ease"
                            }}
                        />

                    </button>

                    {profileOpen && (
                        <div className="profile-dropdown">

                            <div className="profile-dropdown-info">

                                <div className="profile-avatar">
                                    <UserRound size={32} />
                                </div>

                                <h4>{user.full_name}</h4>
                                <p>{user.email}</p>

                            </div>

                            <div className="profile-dropdown-divider"></div>

                            <button
                                type="button"
                                onClick={() => {
                                    setProfileOpen(false);
                                    navigate("/customer/profile");
                                }}
                            >
                                <UserRound size={18} />
                                My Profile
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setProfileOpen(false);
                                    navigate("/customer/settings");
                                }}
                            >
                                <Settings size={18} />
                                Settings
                            </button>

                            <div className="profile-dropdown-divider"></div>

                            <button
                                type="button"
                                className="profile-logout"
                                onClick={handleLogout}
                            >
                                <LogOut size={18} />
                                Logout
                            </button>

                        </div>
                    )}

                </div>

            </div>

        </header>
    );
}

export default CustomerHeader;
