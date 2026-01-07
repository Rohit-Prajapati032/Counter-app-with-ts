import { useState } from "react";
import Button from "../components/Button";
import Message from "../components/Message";

const CounterPage = () => {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => count > 0 && setCount(prev => prev - 1);

  return (
    <>
      <h1 style={styles.heading}>Counter App + TS</h1>

      <div style={styles.container}>
        <Button text="−" fn={decrement} />
        <Message value={count} />
        <Button text="+" fn={increment} />
      </div>
    </>
  );
};

const styles = {
  heading: {
    textAlign: "center" as const,
    marginTop: "20px",
    fontSize: "2.5rem",
    color: "#2c3e50",
  },
  container: {
    height: "70vh",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    gap: "40px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    margin: "40px",
    borderRadius: "16px",
    padding:"8px"
  },
};

export default CounterPage;
