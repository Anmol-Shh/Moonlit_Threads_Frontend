const ShinyText = ({ text, className = "", speed = 4, variant = "dark" }) => {
  const variantClass = variant === "light" ? "shiny-text-light" : "shiny-text";
  return (
    <span
      className={`${variantClass} inline-block ${className}`}
      style={{
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
};

export default ShinyText;
