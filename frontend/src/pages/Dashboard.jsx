import { useLocation } from "react-router-dom";

function Dashboard() {
    const location = useLocation();
    const role = location.pathname.includes("provider")? "Service Provider": "Customer";

    return (
        <div>
            <h1>Hi,{role}!</h1>
            <p>Welcome to Shnoor Services.</p>
        </div>
    );
}

export default Dashboard;
