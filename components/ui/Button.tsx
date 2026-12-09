import type { ComponentProps } from "react";

const variants = {
  // action fill (Maroon light, Gold dark): 18px semibold labels aren't "large text", so Rust would fail 4.5:1
  primary: "bg-action text-bg hover:ring-2 hover:ring-accent hover:ring-offset-2 hover:ring-offset-bg",
  secondary: "border border-action text-action hover:bg-surface",
};

type Variant = keyof typeof variants;

const base =
  "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3.5 font-body text-body leading-none font-semibold transition-colors duration-150 ease-out";

/** Renders an <a> when given href (CTAs), otherwise a <button>. */
export function Button(
  props:
    | ({ variant?: Variant; href: string } & ComponentProps<"a">)
    | ({ variant?: Variant; href?: undefined } & ComponentProps<"button">),
) {
  const { variant = "primary", className = "", ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if (rest.href !== undefined) {
    return <a className={classes} {...(rest as ComponentProps<"a">)} />;
  }
  return <button type="button" className={classes} {...(rest as ComponentProps<"button">)} />;
}
