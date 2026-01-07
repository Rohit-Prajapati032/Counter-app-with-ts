type MessageProps = {
  value: number;
};

const Message = ({ value }: MessageProps) => {
  return (
    <h1 style={styles.counter}>{value}</h1>
  );
};

const styles = {
  counter: {
    fontSize: "4rem",
    color: "#ffffff",
    minWidth: "100px",
    textAlign: "center" as const,
    userSelect: "none",
  },
};

export default Message;
