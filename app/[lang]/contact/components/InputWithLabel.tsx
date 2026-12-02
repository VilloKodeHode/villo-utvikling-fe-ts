"use client";

import React from "react";

export const fieldStyle =
  "w-full px-4 py-2 focus:outline-3 outline-offset-[-2.5px] border rounded-lg bg-light-mist text-light-charcoal border-light-charcoal focus:outline-light-violet dark:bg-dark-onyx dark:text-dark-frost dark:border-dark-frost dark:focus:outline-dark-lavender";

export const labelStyle =
  "block font-bold mb-2 text-light-charcoal dark:text-dark-frost";

// Fields are required, unless optionalLabel is given. Then the label
// shows it, e.g. "Telefon (valgfritt)".
export const InputWithLabel = ({
  name,
  type,
  placeholder,
  setFormData,
  formData,
  children,
  autoComplete,
  inputMode,
  optionalLabel,
  className = "",
}: {
  name: string;
  type: string;
  placeholder: string;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  formData: Record<string, string>;
  children: React.ReactNode;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  optionalLabel?: string;
  className?: string;
}) => {
  const InputComponent = type === "textarea" ? "textarea" : "input";

  return (
    <div className={className}>
      <label
        htmlFor={name}
        className={labelStyle}>
        {children}
        {optionalLabel && (
          <span className="font-normal"> ({optionalLabel})</span>
        )}
      </label>
      <InputComponent
        id={name}
        name={name}
        type={type === "textarea" ? undefined : type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        value={formData[name] || ""}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            [name]: e.target.value,
          }))
        }
        required={!optionalLabel}
        rows={type === "textarea" ? 5 : undefined}
        className={fieldStyle}
      />
    </div>
  );
};
