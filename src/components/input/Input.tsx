import type React from "react";
import "./Input.css";
type InputProps = {
  type?: string;
  name?: string;
  value?: string;
  className?:string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?:string;
  id?:string;
};

const Input: React.FC<InputProps> = ({ type, name , value, onChange, placeholder,className,id }) => {
 
  return (
    <div>
      <input id={id} className={`input ${className || ""}`} type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} />
    </div>

  );
};

export default Input;