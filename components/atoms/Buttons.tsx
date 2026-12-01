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
      className={`button-style-alternative glass-morphism group gap-1 py-3 disabled:opacity-60 disabled:cursor-wait ${className}`}>
      <>
        {children}
        <SendIcon />
      </>
    </button>
  );
}

export function CookieButton({ children, onClick, className }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`glass-morphism-button button-style ${className}`}>
      <>{children}</>
    </button>
  );
}

// Link styles. These are spans, because they are always placed inside
// a link, and a button inside a link is invalid HTML.

export function ReadMoreButton({ children, className }: ButtonProps) {
  return (
    <span
      className={`relative cursor-pointer flex w-fit h-fit justify-center items-center group font-bold uppercase transition duration-200 ease-linear ${className} text-light-ash hover:text-light-violet dark:text-dark-frost dark:hover:text-dark-lavender
       rounded-full shadow-md xl:w-fit active:scale-95 text-p leading-p hover:scale-[1.05] origin-center`}>
      {children}
      <span
        className={`absolute w-full h-[1px] py-[1px] bottom-0
bg-light-ash group-hover:bg-light-violet
dark:bg-dark-frost dark:group-hover:bg-dark-lavender
          `}
      />
    </span>
  );
}

export function BadgeButton({ children, className, borderColor }: ButtonProps) {
  return (
    <span
      className={`button-style-alternative px-2 py-1 text-sm font-medium rounded glass-morphism text-light-obsidian dark:text-dark-ice ${borderColor} ${className}`}>
      {children}
    </span>
  );
}

export function ArrowCTA({ children, className }: ButtonProps) {
  return (
    <span
      className={`relative pr-12 group xl:w-fit origin-center glass-morphism-button button-style ${className}`}>
      {children}
      <ArrowRightIcon />
    </span>
  );
}

export function ExternalCTA({ children, className }: ButtonProps) {
  return (
    <span
      className={`relative pr-12 group xl:w-fit origin-center glass-morphism-button button-style ${className}`}>
      {children}
      <ExternalLinkIcon />
    </span>
  );
}

export const CTAButton = ({ children, className }: ButtonProps) => {
  return (
    <span
      className={`group xl:w-fit ${className} glass-morphism-button-inverse button-style`}>
      {children}
    </span>
  );
};
