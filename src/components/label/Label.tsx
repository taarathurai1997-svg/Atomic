import './Label.css';
type LabelProps={
htmlFor?: string;
children: string;
className?: string;
};
const Label: React.FC<LabelProps>=({htmlFor,children,className}) =>{
    return(
      <label htmlFor={htmlFor} className={`label ${className}`} >
        {children}
      </label>
    );
};
export default Label;