import React from 'react'
import Button from '../../atoms/Button';
import Input from '../../input/Input';
import './SearchBar.css';
type SearchBarProps={
    searchbarName:string;
    placeholder:string;
    onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void;
    value:string;
    className?:string;
    type:'text'  | 'number' | 'password' ;
    children:React.ReactNode;
    onClick:()=>void;
    searchBarClassName?:string;
}


const SearchBar:React.FC<SearchBarProps> = ({
    searchbarName,
    placeholder,
    onChange,
    value,
    className,
    type,
    children,
    onClick,
    searchBarClassName,
}) => {
  return (
    <div className={`searchbar ${searchBarClassName}`}>
        <Input
  id={searchbarName}
  name={searchbarName}
  placeholder={placeholder}
  onChange={onChange}
  value={value}
  className={className}
  type={type}
/>

       <Button onClick={onClick}>{children}</Button>

        </div>
  )
}

export default SearchBar;