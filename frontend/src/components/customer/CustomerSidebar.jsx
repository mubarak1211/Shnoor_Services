import { NavLink,useNavigate} from "react-router-dom";
import {LayoutDashboard,CalendarDays,Search,CalendarPlus,UserRound,Settings,LogOut,X} from "lucide-react";
import {useAuth} from "../../context/AuthContext";

function CustomerSidebar({ sidebarOpen, setSidebarOpen }) {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const handleLogout = async () => {
        await logout();
        navigate("/auth/login", { replace: true });
    };
    return (
        <aside className={`customer-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

            <div className="sidebar-brand">

                <h2>SHNOOR</h2>
                <p>SERVICES</p>
                <span>Customer</span>

                <button
                    className="customer-close-btn"
                    onClick={() => setSidebarOpen(false)}
                >
                    <X size={22} />
                </button>

            </div>

            <nav>

                <NavLink
                    to="/customer/dashboard"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/customer/bookings"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <CalendarDays size={20} />
                    <span>My Bookings</span>
                </NavLink>

                <NavLink
                    to="/customer/services"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <Search size={20} />
                    <span>Browse Services</span>
                </NavLink>

                <NavLink
                    to="/customer/book-appointment"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <CalendarPlus size={20} />
                    <span>Book Appointment</span>
                </NavLink>

                <NavLink
                    to="/customer/profile"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <UserRound size={20} />
                    <span>My Profile</span>
                </NavLink>

                <NavLink
                    to="/customer/settings"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <Settings size={20} />
                    <span>Settings</span>
                </NavLink>

            </nav>

            <button className="sidebar-logout" onClick={handleLogout}>
                <LogOut size={20} />
                <span>Logout</span>
            </button>

        </aside>
    );
}

export default CustomerSidebar;
