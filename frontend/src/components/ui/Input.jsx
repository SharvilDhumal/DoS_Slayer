import React from 'react';

export const Input = React.forwardRef(({ 
  label, 
  id, 
  error, 
  icon: Icon,
  className = '', 
  ...props 
}, ref) => {
  return (
    <div className={`mb-4 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-slate-400" />
          </div>
        )}
        <input
          id={id}
          ref={ref}
          className={`block w-full rounded-lg border bg-white px-3 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-banking-primary focus:border-transparent transition-shadow sm:text-sm ${
            Icon ? 'pl-10' : ''
          } ${
            error 
              ? 'border-banking-danger focus:ring-banking-danger' 
              : 'border-slate-300 hover:border-slate-400'
          }`}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-banking-danger">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
