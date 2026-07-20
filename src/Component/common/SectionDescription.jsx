const SectionDescription = ({
  description,
  align = "center",
  size = "md",
  className = "",
}) => {
  const alignments = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const sizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <p
      className={`mt-4 ${sizes[size]} ${alignments[align]} text-gray-600 leading-8 max-w-3xl ${
        align === "center" ? "mx-auto" : ""
      } ${className}`}
    >
      {description}
    </p>
  );
};

export default SectionDescription;