import {Menu,Search,Bell,UserRound,ArrowRight} from "lucide-react";
import { useState } from "react";

function CustomerHeader({sidebarOpen,setSidebarOpen}){
    const [search, setSearch] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Search:", search);
    };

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
                    <p>Welcome back, Customer!</p>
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

                <button className="notification-btn">
                    <Bell size={21} />
                </button>

                <div className="customer-user">

                    <div className="user-avatar">
                        <UserRound size={20} />
                    </div>

                    <div>
                        <h4>Customer</h4>
                        <p>Customer</p>
                    </div>

                </div>

            </div>

        </header>
    );
}

export default CustomerHeader;
