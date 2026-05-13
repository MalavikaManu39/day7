import { useState, useEffect } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Counter App</h2>

      <h1>{count}</h1>

      <div className="buttons">
        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button onClick={() => setCount(count - 1)}>
          Decrease
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

function Joke() {
  const [joke, setJoke] = useState("");

  const fetchJoke = async () => {
    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      const data = await response.json();

      setJoke(`${data.setup} 😂 ${data.punchline}`);
    } catch (error) {
      setJoke("Failed to fetch joke!");
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="card">
      <h2>Random Joke</h2>

      <p>{joke}</p>

      <button onClick={fetchJoke}>
        Get New Joke
      </button>
    </div>
  );
}

export default function App() {
  return (
    <div className="container">
      <h1>React Day 7 Project</h1>

      <Counter />

      <Joke />
    </div>
  );
}