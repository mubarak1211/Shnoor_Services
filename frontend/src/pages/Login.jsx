import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Login(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { setUser } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            const response = await api.post("/auth/login", {email,password});
            const user = response.data.user;

            setUser(user);

            const roleId = Number(user.role_id);

            if (roleId === 1) {
                navigate("/admin/dashboard");
            } else if (roleId === 2) {
                navigate("/provider/dashboard");
            } else if (roleId === 3) {
                navigate("/customer/dashboard");
            } else {
                alert("User role not found!");
            }

        } catch (error) {
            console.log("Login error:", error);
            alert( "Login failed");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Shnoor Services</h1>

                <p className="subtitle">
                    Login to continue to your account
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit">Login</button>
                </form>

                <p className="register-text">
                    Don't have an account?
                    <Link to="/#register">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
