import { useCounter } from "./store/counterStore";

function Input() {
  const { number } = useCounter();

  const handleChange = (e) => {
    const value = parseInt(e.target.value) || 0;
    number(value);
  };
  return (
    <div>
      <input type="number" onChange={handleChange} placeholder="Enter number" />
    </div>
  );
}

export default Input;
