// SPDX-License-Identifier: LicenseRef-Innovation-Enabling
import { useId } from "react";

export const Input = ({
  label,
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
}) => {
  const inputId = useId();
  const hintId = `${inputId}-hint`;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <input
        id={inputId}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-describedby={hint ? hintId : undefined}
        className="
          w-full px-4 py-3
          border border-gray-300 rounded-lg
          bg-white dark:bg-gray-800
          text-gray-900 dark:text-gray-100
          placeholder-gray-500 dark:placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          hover:border-gray-400 dark:hover:border-gray-600
          transition-all duration-200 ease-in-out
          shadow-sm hover:shadow-md focus:shadow-lg
        "
      />
      {hint && <p id={hintId} className="text-sm text-gray-600 dark:text-gray-400">{hint}</p>}
    </div>
  );
};
