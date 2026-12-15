import {useState} from "react";
import CustomerSidebar from "./customerSidebar";
import CustomerHeader from "./CustomerHeader";

function CustomerLayout({ children }){

    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    return (
        <div className="customer-layout">

            <CustomerSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            {sidebarOpen && (
                <div
                    className="customer-overlay"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            <div className="customer-main">

                <CustomerHeader
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />

                <main className="customer-content">
                    {children}
                </main>

            </div>

        </div>
    );
}

export default CustomerLayout;
