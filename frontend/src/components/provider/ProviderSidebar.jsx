import { NavLink } from "react-router-dom";
import {LayoutDashboard,CalendarDays,ClipboardList,Clock,UserRound,Settings,LogOut,X} from "lucide-react";

function ProviderSidebar({sidebarOpen,setSidebarOpen}){
    return (
        <aside className={`provider-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

            <div className="sidebar-brand">

                <h2>SHNOOR</h2>
                <p>SERVICES</p>
                <span>Service Provider</span>

                <button
                    type="button"
                    className="provider-close-btn"
                    onClick={() => setSidebarOpen(false)}
                >
                    <X size={22} />
                </button>

            </div>

            <nav>

                <NavLink
                    to="/provider/dashboard"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <LayoutDashboard size={20} strokeWidth={1.8} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/provider/schedule"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <CalendarDays size={20} strokeWidth={1.8} />
                    <span>My Schedule</span>
                </NavLink>

                <NavLink
                    to="/provider/appointments"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <ClipboardList size={20} strokeWidth={1.8} />
                    <span>Appointments</span>
                </NavLink>

                <NavLink
                    to="/provider/availability"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <Clock size={20} strokeWidth={1.8} />
                    <span>Availability</span>
                </NavLink>

                <NavLink
                    to="/provider/profile"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <UserRound size={20} strokeWidth={1.8} />
                    <span>My Profile</span>
                </NavLink>

                <NavLink
                    to="/provider/settings"
                    className="sidebar-link"
                    onClick={() => setSidebarOpen(false)}
                >
                    <Settings size={20} strokeWidth={1.8} />
                    <span>Settings</span>
                </NavLink>

            </nav>

            <button className="sidebar-logout">
                <LogOut size={20} strokeWidth={1.8} />
                <span>Logout</span>
            </button>

        </aside>
    );
}

export default ProviderSidebar;