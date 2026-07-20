const SectionHeading = ({
  title,
  align = "center",
  size = "md",
  color = "dark",
  className = "",
}) => {
  const alignments = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const sizes = {
    sm: "text-3xl md:text-4xl",
    md: "text-4xl md:text-5xl",
    lg: "text-5xl md:text-6xl",
  };

  const colors = {
    dark: "text-gray-900",
    light: "text-white",
    primary: "text-blue-600",
  };

  return (
    <h2
      className={`${sizes[size]} ${alignments[align]} ${colors[color]} font-bold leading-tight tracking-tight ${
        align === "center" ? "mx-auto" : ""
      } ${className}`}
    >
      {title}
    </h2>
  );
};

export default SectionHeading;