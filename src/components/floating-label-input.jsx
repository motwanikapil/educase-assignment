import React, { useState } from "react";

const FloatingLabelInput = ({
  id,
  type = "text",
  value,
  onChange,
  label,
  placeholder,
  required = false,
  className = "",
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const hasValue = Boolean(value);
  const isLabelVisible = isFocused || hasValue;

  return (
    <div className={`relative ${className}`}>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={isFocused || !hasValue ? placeholder : " "}
        className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-900 transition-all`}
        required={required}
        {...props}
      />
      <label
        htmlFor={id}
        className={`absolute left-4 transition-all text-xs pointer-events-none ${"top-0 text-xs bg-white px-1 text-purple-600 text-gray-500 text-xs"}`}
      >
        {label}
      </label>
    </div>
  );
};

export default FloatingLabelInput;
