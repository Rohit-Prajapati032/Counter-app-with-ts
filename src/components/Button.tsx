type ButtonProps = {
  text: string;
  fn: () => void;
};

const Button = ({ text, fn }: ButtonProps) => {
  return (
    <button style={styles.btn} onClick={fn}>
      {text}
    </button>
  );
};

const styles = {
  btn: {
    width: "80px",
    height: "80px",
    fontSize: "2.5rem",
    borderRadius: "50%",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#fff",
    color: "#764ba2",
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },
};

export default Button;
