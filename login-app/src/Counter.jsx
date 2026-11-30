import { useState } from "react";

// A button that counts how many times it has been clicked.
function Counter() {
  const [count, setCount] = useState(0);

  // Adds 1 to the count.
  function handleClick() {
    setCount(count + 1);
  }

  return <button onClick={handleClick}>Clicked {count} times</button>;
}

export default Counter;
