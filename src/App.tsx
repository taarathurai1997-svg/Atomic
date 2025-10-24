import "./App.css";
import Homepage from "./components/pages/homepage/Homepage";
import Loginpage from "./components/pages/loginpage/Loginpage";
import Registerpage from "./components/pages/registerpage/Registerpage";
import Profile from "./components/pages/profile/Profile";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <div className="main-container">
    
     <AuthProvider>  
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/loginpage" element={<Loginpage/>}/>
        </Routes>
        </BrowserRouter>
        </AuthProvider>
      
    </div>
  );
}
export default App;
