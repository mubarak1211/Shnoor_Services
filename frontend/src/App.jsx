import AppRoutes from "./routes/appRoutes.jsx"
import {BrowserRouter} from "react-router-dom";

function App() {
    return (
        <BrowserRouter>
            <AppRoutes/>
        </BrowserRouter>
        
    );
}

export default App;