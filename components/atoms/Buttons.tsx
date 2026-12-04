"use client";

import type { ButtonProps } from "@app-types/PageProps";
import { ArrowRightIcon, ExternalLinkIcon, SendIcon } from "./SvgIcons";

// Real buttons (they do something on click)

export default function CallToActionButton({
  children,
  onClick,
  className,
}: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`button-style-alternative glass-morphism ${className}`}>
      <>{children}</>
    </button>
  );
}

export function SendCTA({
  children,
  onClick,
  className = "",
  type = "button",
  disabled,
}: ButtonProps & { disabled?: boolean }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`button-style glass-morphism-button-inverse group disabled:opacity-60 disabled:cursor-wait ${className}`}>
      <>
        {children}
        <SendIcon />
      </>
    </button>
  );
}

// Link styles. These are spans, because they are always placed inside
// a link, and a button inside a link is invalid HTML.

// A text link with an underline, e.g. "Les mer"
export function ReadMoreButton({ children, className = "" }: ButtonProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 w-fit font-semibold underline decoration-2 underline-offset-[6px] transition-colors duration-200 text-light-obsidian decoration-light-fog hover:text-light-violet hover:decoration-light-violet group-hover:text-light-violet group-hover:decoration-light-violet dark:text-dark-ice dark:decoration-dark-shadow dark:hover:text-dark-lavender dark:hover:decoration-dark-lavender dark:group-hover:text-dark-lavender dark:group-hover:decoration-dark-lavender ${className}`}>
      {children}
    </span>
  );
}

// Secondary button with an arrow
export function ArrowCTA({ children, className = "" }: ButtonProps) {
  return (
    <span className={`group button-style glass-morphism-button ${className}`}>
      {children}
      <ArrowRightIcon />
    </span>
  );
}

// Secondary button for links that open another site
export function ExternalCTA({ children, className = "" }: ButtonProps) {
  return (
    <span className={`group button-style glass-morphism-button ${className}`}>
      {children}
      <ExternalLinkIcon />
    </span>
  );
}

// Primary button
export const CTAButton = ({ children, className = "" }: ButtonProps) => {
  return (
    <span className={`group button-style glass-morphism-button-inverse ${className}`}>
      {children}
    </span>
  );
};
