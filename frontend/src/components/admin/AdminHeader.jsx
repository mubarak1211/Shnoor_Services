import {Menu,Search,Bell,ShieldCheck,ArrowRight} from "lucide-react";
import { useState } from "react";

function AdminHeader({ setSidebarOpen, sidebarOpen }) {

    const [search, setSearch] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Search:", search);
    };

    return (
        <header className={`admin-header ${sidebarOpen ? "header-sidebar-open" : ""}`}>

            <div className="header-left">

                <button
                    type="button"
                    className="admin-menu-btn"
                    onClick={() => setSidebarOpen(true)}
                >
                    <Menu size={22} />
                </button>

                <div className="header-title">
                    <h2>Admin Dashboard</h2>
                    <p>Welcome back, Admin!</p>
                </div>

            </div>

            <form className="admin-search-box" onSubmit={handleSubmit}>

                <Search size={19} />

                <input
                    type="text"
                    placeholder="Search anything..."
                    className="admin-search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit" className="admin-search-btn">
                    <ArrowRight size={19} />
                </button>

            </form>

            <div className="admin-header-right">

                <button className="admin-notification">
                    <Bell size={21} />
                </button>

                <div className="admin-user">

                    <div className="admin-avatar">
                        <ShieldCheck size={21} />
                    </div>

                    <div>
                        <h4>Admin</h4>
                        <p>Super Admin</p>
                    </div>

                </div>

            </div>

        </header>
    );
}

export default AdminHeader;

