import { useState } from "react";
import Button from "./Button";

function Counter_toggle() {
  const [count, setCount] = useState(0);
  const [isTextVisible, setIsTextVisible] = useState(true);

  function toggleText() {
    // Function to toggle text visibility or content
    setIsTextVisible(!isTextVisible);
  }

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-xl font-semibold m-4 ">Counter Toggle Component</h1>
      <div className="flex gap-4 m-4">
        <Button text="Increase" onClick={() => setCount(count + 1)} />
        <Button text="Decrease" onClick={() => setCount(count - 1)} />
      </div>

      <div className="text-xl font-semibold m-4 p-4 inline-block bg-gray-200 rounded-xl shadow-xl">
        <h2>Count: {count}</h2>

        {isTextVisible && <p>This is a text that will be displayed.</p>}
      </div>

      <div className="flex gap-4 m-4">
        <Button text="Toggle text" onClick={toggleText} />
      </div>
    </div>
  );
}

export default Counter_toggle;
