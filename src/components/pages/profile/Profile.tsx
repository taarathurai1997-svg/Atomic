import React from "react";
import "./Profile.css";
import Label from "../../label/Label";
import Input from "../../input/Input";
import Button from "../../atoms/Button";
const ProfilePage = () => {
  return (
    <div className="back">
      <h1>Profile</h1>
      <p>View all your profile details here.</p>
      <div className="profile">
      <div className="profile-container">
        <div className="profile-left-container"><div className="dot"></div>
          <h2>Taarany</h2>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Premium user</p>
          <br/><br/><br/>
          <img src="/src/assets/image/prof.jpg" alt="profile" />
        </div>
        <div className="profile-right-container">
          <h4>Bio & Other details</h4>

          <div className="rleft">
            <div className="a">
              <div className="la">
                <Label
                  htmlFor="role"
                  className="profile-label"
                  children="My Role"
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Beatmaker"
                />
                <hr></hr>
              </div>
              <div className="la">
                <Label
                  htmlFor="role"
                  className="profile-label"
                  children="My Experience Level"
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Intermediate"
                />
                <hr></hr>
              </div>
            </div>
            <div className="a">
              <div className="la">
                <Label
                  htmlFor="role"
                  className="profile-label"
                  children="My 3 favorite Artists"
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Ninho,lee,Katy perry"
                />
                <hr></hr>
              </div>
              <div className="la">
                <Label
                  htmlFor="role"
                  className="profile-label"
                  children="My Favarite Music gendre "
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Trap"
                />
                <hr></hr>
              </div>
            </div>
            <div className="a">
              <div className="la">
           <Label
                  htmlFor="role"
                  className="profile-label"
                  children="The software or Equipment i Use"
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Ableton"
                />
                <hr></hr>
              </div>
              <div className="la">
                <Label
                  htmlFor="role"
                  className="profile-label"
                  children="My preffered music mood"
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Melancholic"
               />
                <hr></hr>
              </div>
            </div>
            <div className="a">
              <div className="la">
               <Label
                  htmlFor="role"
                  className="profile-label"
                  children="My City or Region"
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="California,USA"
                />
                <hr></hr>
              </div>
              <div className="la">
                <Label
                  htmlFor="role"
                  className="profile-label"
                  children="Availability"
                />
                
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Available for collab"
                />
                <hr></hr>
              </div>
            </div>
            <div className="a">
              <div className="la">
            <Label
                  htmlFor="role"
                  className="profile-label"
                  children="Badges"
                />
                           <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="Trap Collabration"
                />
                <hr></hr>
              </div>
              <div className="la">
               <Label
                  htmlFor="role"
                  className="profile-label"
                  children="Tags"
                />
                <Input
                  type="text"
                  name="name"
                  className="profile-input"
                  placeholder=""
                  value="#Drill,#Rap-US"
                />
                <hr></hr>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ProfilePage;
