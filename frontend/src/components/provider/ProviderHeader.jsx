import { Menu, Search, Bell, UserRound, ArrowRight } from "lucide-react";
import { useState } from "react";

function ProviderHeader({sidebarOpen,setSidebarOpen}) {
    const [search, setSearch] = useState("");
    const handleSubmit =(e)=>{
        e.preventDefault();
        console.log(search);
    };

    return (
        <header className={`provider-header ${sidebarOpen ? "header-sidebar-open" : ""}`}>

            <div className="header-left">
                <button
                    type="button"
                    className="provider-menu-btn"
                    onClick={() => setSidebarOpen(true)}
                >
                    <Menu size={22} />
                </button>

                <div className="header-title">
                    <h2>Provider Dashboard</h2>
                    <p>Welcome back, Service Provider!</p>
                </div>
            </div>

            <form className="provider-search-box" onSubmit={handleSubmit}>

                <Search size={19} />

                <input
                    type="text"
                    placeholder="Search anything..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit" className="provider-search-btn">
                    <ArrowRight size={19} />
                </button>

            </form>

            <div className="header-right">

                <button className="notification-btn">
                    <Bell size={21} />
                </button>

                <div className="provider-user">
                    <div className="user-avatar">
                        <UserRound size={20} />
                    </div>

                    <div>
                        <h4>Provider</h4>
                        <p>Service Provider</p>
                    </div>
                </div>

            </div>

        </header>
    );
}

export default ProviderHeader;
