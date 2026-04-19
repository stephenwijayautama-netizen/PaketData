import React from "react";

const Input = ({ 
  label, 
  error, 
  icon, 
  className = "", 
  containerClassName = "",
  id,
  type = "text",
  ...props 
}) => {
  return (
    <div className={`flex flex-col space-y-1.5 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {icon && (
          <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-500'}`}>
            {icon}
          </div>
        )}
        <input
          id={id}
          type={type}
          className={`
            w-full py-3.5 bg-gray-50 border transition-all duration-200 rounded-2xl outline-none
            ${icon ? 'pl-12 pr-4' : 'px-5'}
            ${error 
              ? 'border-red-200 focus:border-red-500 focus:ring-4 focus:ring-red-100 bg-red-50/30' 
              : 'border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:bg-white'}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs font-medium text-red-500 ml-1 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
