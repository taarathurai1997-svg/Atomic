import React from 'react'
import "./Footer.css"
import Button from "../../atoms/Button";

type FooterProps = {


}
const Footer:React.FC<FooterProps> = () => {
  return (
    <div className="footer">
      <div className="footer-logo">Logo</div>
      <div className="footer-center-text">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;john © 2025 </div>
      <div className="footer-right">
        <div>
          <Button onClick={()=>alert("Twitter")}>T</Button>
        </div>
        <div>
          <Button onClick={()=>alert("Gmail")}>G</Button>
        </div>
        <div>
          <Button onClick={()=>alert("Facebook")}>F</Button>
        </div>
        <div>
          <Button onClick={()=>alert("Linkedin")}>Li</Button>
        </div>
      </div>
    </div>
  )
}

export default Footer