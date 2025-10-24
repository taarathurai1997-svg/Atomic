import React, { useState } from 'react';
import Footer from "../../organisms/footer/Footer"
import Header from '../../organisms/header/Header';
import { useNavigate } from 'react-router-dom';
import "./Mainlayout.css"
type MainlayoutProps= {
    children:React.ReactNode;
};
const Mainlayout:React.FC<MainlayoutProps> = ({children}) => {
  const navigate=useNavigate();
        const[value,setvalue] = useState("");
        const handleInput =(e: React.ChangeEvent<HTMLInputElement>) => {
            setvalue(e.target.value)
        };

  return (
    <div className="Layout-container">
      <div className="header">
    <Header
    onchange={handleInput}
    value={value}
    onClickProfile={()=> navigate("/profile")}
    onClickLogout={()=> navigate("/loginpage")}
    /></div>
    <main className="main">{children}</main>
    <div className="footer">
    <Footer/>
</div>
</div>
  )
}

export default Mainlayout