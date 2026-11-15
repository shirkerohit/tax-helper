import type { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  variant?: "default" | "interactive" | "highlighted";
  padding?: "sm" | "md" | "lg";
  className?: string;
}

const variantClasses: Record<NonNullable<CardProps["variant"]>, string> = {
  default: "",
  interactive: "transition hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
  highlighted: "border-blue-300 ring-1 ring-blue-100",
};

const paddingClasses: Record<NonNullable<CardProps["padding"]>, string> = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  children,
  variant = "default",
  padding = "md",
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white shadow-sm ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
}