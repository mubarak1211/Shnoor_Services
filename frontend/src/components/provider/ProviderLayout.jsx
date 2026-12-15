import {useState} from "react";
import ProviderSidebar from "./ProviderSidebar";
import ProviderHeader from "./ProviderHeader";

function ProviderLayout({ children }) {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="provider-dashboard">

            <ProviderSidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            {sidebarOpen && (
                <div
                    className="provider-overlay"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            <div className="provider-content">

                <ProviderHeader
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />

                <main className="dashboard-main">
                    {children}
                </main>

            </div>

        </div>
    );
}

export default ProviderLayout;
