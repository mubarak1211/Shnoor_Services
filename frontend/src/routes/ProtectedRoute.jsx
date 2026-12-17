import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({allowedRole}){
    const {user,loading} = useAuth();
    if (loading){
        return <p>Checking authentication...</p>;
    }
    if (!user){
        return <Navigate to="/auth/login" replace />;
    }

    if (String(user.role_id) !== String(allowedRole)) {
        const rolePaths = {
            "1": "/admin/dashboard",
            "2": "/provider/dashboard",
            "3": "/customer/dashboard"
        };

        return (
            <Navigate
                to={rolePaths[String(user.role_id)] || "/auth/login"}
                replace
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;
