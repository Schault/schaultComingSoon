import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block font-inter text-xs font-medium uppercase tracking-widest text-black/50"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full border bg-white/80 backdrop-blur-sm px-4 py-3.5 font-inter text-sm text-black/90 outline-none transition-all duration-200 placeholder:text-black/30 focus:border-[#CC0000] focus:bg-white ${
          error ? "border-[#CC0000]" : "border-black/10"
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 font-inter text-xs text-[#CC0000]">{error}</p>
      )}
    </div>
  );
}
