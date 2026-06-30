import React from "react";

// 1. Text / General Input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", id, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && <div className="absolute left-3 text-slate-400 dark:text-slate-500">{icon}</div>}
          <input
            id={id}
            ref={ref}
            className={`w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus-ring rounded-input ${
              icon ? "pl-10" : "px-3.5"
            } py-2.5 transition-all outline-hidden text-slate-950 dark:text-slate-100 ${
              error ? "border-red-500 focus-visible:ring-red-500" : ""
            } ${className}`}
            {...props}
          />
        </div>
        {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";

// 2. Textarea
interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {label}
          </label>
        )}
        <textarea
          id={id}
          ref={ref}
          className={`w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus-ring rounded-input px-3.5 py-2.5 transition-all outline-hidden min-h-[100px] resize-y text-slate-950 dark:text-slate-100 ${
            error ? "border-red-500 focus-visible:ring-red-500" : ""
          } ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
      </div>
    );
  }
);
TextArea.displayName = "TextArea";

// 3. Select
interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = "", id, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {label}
          </label>
        )}
        <select
          id={id}
          ref={ref}
          className={`w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus-ring rounded-input px-3.5 py-2.5 transition-all outline-hidden text-slate-950 dark:text-slate-100 ${
            error ? "border-red-500 focus-visible:ring-red-500" : ""
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white dark:bg-slate-900">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
      </div>
    );
  }
);
Select.displayName = "Select";

// 4. Search Input
interface SearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (val: string) => void;
}

export const SearchInput: React.FC<SearchProps> = ({ className = "", onSearch, ...props }) => {
  return (
    <div className="relative flex items-center w-full">
      <div className="absolute left-3.5 text-slate-400 pointer-events-none">
        <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        className={`w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white dark:bg-slate-900/60 dark:hover:bg-slate-900 dark:focus:bg-slate-950 border border-transparent dark:border-slate-800/60 focus:border-primary-500 text-sm rounded-input pl-10 pr-4 py-2.5 transition-all outline-hidden text-slate-900 dark:text-slate-100 ${className}`}
        onChange={(e) => onSearch?.(e.target.value)}
        {...props}
      />
    </div>
  );
};

// 5. Toggle Switch
interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className = "", id, ...props }, ref) => {
    return (
      <label htmlFor={id} className="inline-flex items-center justify-between cursor-pointer w-full select-none">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <div className="relative">
          <input
            id={id}
            type="checkbox"
            ref={ref}
            className="sr-only peer"
            {...props}
          />
          <div className="w-10 h-6 bg-slate-200 peer-focus:outline-hidden dark:bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:after:bg-slate-300 dark:after:border-slate-600 peer-checked:bg-primary-600"></div>
        </div>
      </label>
    );
  }
);
Switch.displayName = "Switch";

// 6. Checkbox
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = "", id, ...props }, ref) => {
    return (
      <label htmlFor={id} className="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <input
          id={id}
          type="checkbox"
          ref={ref}
          className={`h-4.5 w-4.5 text-primary-600 focus:ring-primary-500 border-slate-300 dark:border-slate-800 dark:bg-slate-900 rounded-sm cursor-pointer ${className}`}
          {...props}
        />
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";
