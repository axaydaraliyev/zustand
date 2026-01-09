import { useCounter } from "./store/counterStore";
import Input from "./input";

function App() {
  const { count, increment, decrement } = useCounter();

  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <Input />
    </div>
  );
}

export default App;
