import { useState } from "react";

const Greeting = ({ info }) => {
  const [color, setColor] = useState("blue");

  function handleChange() {
    setColor(prev => (prev === "blue" ? "red" : "blue"));
  }

  return (
    <>
      <ul>
        {info.map(user => (
          <li key={user.id} style={{ color:color }}>
            Hello, {user.name} | Age: {user.age}, Address: {user.address}
          </li>
        ))}
      </ul>

      <button onClick={handleChange}>
        Change Color
      </button>
    </>
  );
};

export default Greeting;
