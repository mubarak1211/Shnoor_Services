import {NavLink,useNavigate} from "react-router-dom";
import {LayoutDashboard,BriefcaseBusiness,Users,CalendarDays,ChartNoAxesCombined,HandCoins,Settings,LogOut,X} from "lucide-react";
import {useAuth} from "../../context/AuthContext";

function AdminSidebar({sidebarOpen,setSidebarOpen}){
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async ()=>{
        await logout();
        navigate("/auth/login", { replace: true });
    };
    return (
        <aside className={`admin-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
            <div className="sidebar-brand">
                <h2>SHNOOR</h2>
                <p>SERVICES</p>
                <span>Admin Panel</span>

                <button
                    className="sidebar-close-btn"
                    onClick={() => setSidebarOpen(false)}
                >
                    <X size={22} />
                </button>

            </div>

            <nav>

                <NavLink to="/admin/dashboard" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                    <LayoutDashboard size={20}  />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/admin/providers" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                    <BriefcaseBusiness size={20}  />
                    <span>Service Providers</span>
                </NavLink>

                <NavLink to="/admin/customers" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                    <Users size={20}  />
                    <span>Customers</span>
                </NavLink>

                <NavLink to="/admin/appointments" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                    <CalendarDays size={20}  />
                    <span>Appointments</span>
                </NavLink>

                <NavLink to="/admin/analytics" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                    <ChartNoAxesCombined size={20}  />
                    <span>Analytics</span>
                </NavLink>

                <NavLink to="/admin/commissions" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                    <HandCoins size={20}  />
                    <span>Commissions</span>
                </NavLink>

                <NavLink to="/admin/settings" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                    <Settings size={20}  />
                    <span>Settings</span>
                </NavLink>

            </nav>

            <button className="sidebar-logout" onClick={handleLogout}>
                <LogOut size={20} strokeWidth={1.8} />
                <span>Logout</span>
            </button>

        </aside>
    );
}

export default AdminSidebar;
