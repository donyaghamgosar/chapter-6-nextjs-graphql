import { useEffect, useState } from "react";

export default function Weather() {
  const [count, setCount] = useState(0);
  useEffect(() => setCount(1), []);
  return (
    <main className="container">
      <h1>Weather Component</h1>
      <p>React state example retained from Chapter 5.</p>
      <p>Counter: {count}</p>
      <button onClick={() => setCount((value) => value + 1)}>Increase counter</button>
      <p><a href="/">Back home</a></p>
    </main>
  );
}
