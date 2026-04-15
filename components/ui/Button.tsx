import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
  isLoading?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  isLoading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "relative font-bebas text-lg tracking-[0.2em] px-8 py-4 transition-all duration-300 focus-ring uppercase overflow-hidden group";

  const variants = {
    primary:
      "bg-[#CC0000] text-white border-2 border-[#CC0000] hover:bg-transparent hover:text-[#CC0000]",
    outline:
      "bg-transparent text-black/90 border-2 border-black/20 hover:border-[#CC0000] hover:text-[#CC0000]",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${
        disabled || isLoading ? "cursor-not-allowed opacity-50" : ""
      } ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <svg
            className="h-4 w-4 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          JOINING...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
