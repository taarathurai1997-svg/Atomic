import { Navigate,Routes,Route } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loginpage from "./pages/loginpage/Loginpage";
import Homepage from "./pages/homepage/Homepage";
import ProfilePage from "./pages/profile/Profile";

const AppRoutes=()=>{
    const {isAuthenticated}:any=useAuth();


  return (
    <Routes>
     {!isAuthenticated?(
        <> 
        <Route path="/loginpage" element={<Loginpage/>}/>
        <Route path="*" element={<Navigate to="/login" replace/>}/>
        </>
        ):(
            <>
                      <Route path="/" element={<Homepage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/loginpage" element={<Navigate to="/" replace/>}/>
            </>
        )}     
        </Routes>
  );
};
export default AppRoutes;

