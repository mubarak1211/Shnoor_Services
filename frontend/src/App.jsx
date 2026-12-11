import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/provider/dashboard" element={<Dashboard/>} />
                <Route path="/customer/dashboard" element={<Dashboard/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;