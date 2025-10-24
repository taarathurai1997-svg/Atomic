import React from "react";
import SearchBar from "../../molecules/searchbar/SearchBar";
import Button from "../../atoms/Button";
import "./Header.css";

type HeaderProps = {
  onchange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
  onClickProfile: () => void;
    onClickLogout: () => void;
};
const Header: React.FC<HeaderProps> = ({ onchange, value, onClickProfile,onClickLogout }) => {
  return (
    <div className="header-container">
      <div className="logo">Logo</div>
      <div className="header-right">
        <div>
          <SearchBar
            searchbarName="Search"
            placeholder="Search"
            onChange={onchange}
            value={value}
            onClick={() => alert("Hello world")}
            children={"Go"}
            type="text"
            className="app-searchbar"
          />
        </div>
        <div>
          <Button onClick={onClickProfile}>Profile</Button>
        </div>
        <div>
          <Button onClick={onClickLogout}>Login</Button>
        </div>
      </div>
    </div>
  );
};

export default Header;
