import { useState } from "react";
import ButtonCounter from "./ButtonCounter";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleCount = () => {
    setCount(count + 1);
  };
  return (
    <div>
      {count}
      <br />

      <ButtonCounter
        onClick={handleCount}
        label="increment"
        backgroundColor="#45eebb"
        buttonStyleVersion="counter-button2"
        size="large"
      />
    </div>
  );
};
export default Counter;
