"use client";

import React from "react";

export const fieldStyle =
  "w-full px-4 py-2.5 border rounded-xl transition-colors bg-light-paper text-light-obsidian border-light-charcoal/60 placeholder:text-light-charcoal/70 hover:border-light-violet focus:outline-2 focus:outline-offset-0 focus:outline-light-violet focus:border-light-violet dark:bg-dark-midnight dark:text-dark-ice dark:border-dark-twilight/60 dark:placeholder:text-dark-twilight dark:hover:border-dark-lavender dark:focus:outline-dark-lavender dark:focus:border-dark-lavender";

export const labelStyle =
  "block font-semibold mb-2 text-light-obsidian dark:text-dark-ice";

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
