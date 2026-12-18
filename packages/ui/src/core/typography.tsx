import * as React from "react";

type TypographyVariant = "h1" | "h2" | "h3" | "body" | "muted" | "code";

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: React.ElementType;
}

const variantClasses: Record<TypographyVariant, string> = {
  h1: "text-3xl font-bold tracking-tight sm:text-4xl",
  h2: "text-2xl font-semibold tracking-tight",
  h3: "text-lg font-semibold",
  body: "text-base leading-relaxed",
  muted: "text-sm text-neutral-500 dark:text-neutral-400",
  code: "rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-sm dark:bg-neutral-800",
};

const defaultTag: Record<TypographyVariant, React.ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body: "p",
  muted: "p",
  code: "code",
};

/**
 * Shared typography component for Project-Armin applications.
 */
export function Typography({
  variant = "body",
  as,
  className = "",
  children,
  ...props
}: TypographyProps) {
  const Component = as ?? defaultTag[variant];
  const combined = `${variantClasses[variant]} ${className}`.trim();

  return (
    <Component className={combined} {...props}>
      {children}
    </Component>
  );
}
