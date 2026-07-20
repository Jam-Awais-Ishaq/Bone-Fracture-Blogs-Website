const Button = ({
  children,
  type = "button",
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  className = "",
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-1 hover:shadow-xl focus:ring-blue-200",

    secondary:
      "border-2 border-blue-600 bg-white text-blue-600 hover:bg-blue-600 hover:text-white hover:-translate-y-1 hover:shadow-xl focus:ring-blue-200",

    outline:
      "border border-gray-300 bg-white text-gray-700 hover:border-blue-600 hover:text-blue-600 hover:shadow-lg focus:ring-gray-200",

    danger:
      "bg-red-600 text-white hover:bg-red-700 hover:shadow-xl focus:ring-red-200",

    success:
      "bg-green-600 text-white hover:bg-green-700 hover:shadow-xl focus:ring-green-200",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? (
        <>
          <svg
            className="h-5 w-5 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-20"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>

            <path
              className="opacity-90"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>

          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;