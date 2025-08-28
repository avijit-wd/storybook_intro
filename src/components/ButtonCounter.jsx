import "./buttonCounter.css";
const ButtonCounter = ({
  label,
  onClick,
  size,
  backgroundColor,
  buttonStyleVersion,
}) => {
  return (
    <div>
      <button
        className={[buttonStyleVersion, `counter-button--${size}`].join(" ")}
        onClick={onClick}
        style={backgroundColor && { backgroundColor }}
      >
        {label}
      </button>
    </div>
  );
};
export default ButtonCounter;
