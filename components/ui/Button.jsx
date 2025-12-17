"use client";

export default function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`px-6 py-3 rounded-full bg-[#E54521] text-white cursor-pointer hover:shadow-[0px_0px_4px_#E54521] ${className}`}
    >
      {children}
    </button>
  );
}
