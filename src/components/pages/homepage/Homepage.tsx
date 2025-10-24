import { useEffect, useState } from "react";
import Mainlayout from "../../templates/mainlayout/Mainlayout";
import ProfilePage from "../profile/Profile";
const Homepage = () => {
  const variable1 = 4;
  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>("");
  const handleClick = () => {
    setCount(count + 1);
  };
  const handleClickdec = () => {
    setCount(count - 1);
  };
  useEffect(() => {
    setCount(count + 1);
  }, []);
  return (
    <Mainlayout>
      {/* <h1>Homepage</h1>
    <p>This is the home page</p> */}
      <button onClick={handleClick}>Increse Count</button>
      <label> count:{count}</label>
      <button onClick={handleClickdec}>Decrese Count</button>
      <input value={name} onChange={(e) => setName(e.target.value)} />
    </Mainlayout>
  );
};

export default Homepage;
