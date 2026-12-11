"use client";

import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ButtonShiftProps {
  text?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  className?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  children?: React.ReactNode;
  ariaLabel?: string;
  icon?: React.ReactNode;
}

const ButtonShift = ({
  text,
  href,
  onClick,
  className = "",
  target,
  rel,
  type = "button",
  children,
  ariaLabel,
  icon,
}: ButtonShiftProps) => {
  const contentText = text || (typeof children === "string" ? children : undefined);

  const innerText = contentText ? (
    <span className="inline-block overflow-hidden pointer-events-none">
      {[...contentText].map((char, index) => (
        <span
          key={index}
          className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[1.25em] group-focus-visible:-translate-y-[1.25em]"
          style={{
            textShadow: "0 1.25em currentColor",
            whiteSpace: char === " " ? "pre" : undefined,
          }}
        >
          {char}
        </span>
      ))}
    </span>
  ) : (
    children
  );

  const content = (
    <>
      {icon}
      {innerText}
    </>
  );

  const defaultClasses =
    "group inline-flex items-center justify-center gap-2 h-11 px-6 text-xs font-semibold uppercase tracking-wider rounded-full cursor-pointer bg-primary text-primary-foreground transition-all duration-300 shadow-md hover:shadow-lg";

  const combinedClasses = cn(defaultClasses, className);

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={combinedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={combinedClasses}
    >
      {content}
    </button>
  );
};

export default ButtonShift;
