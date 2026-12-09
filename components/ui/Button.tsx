import type { ComponentProps } from "react";

const variants = {
  primary: "bg-wineblossom text-ivory-bloom hover:bg-rose-ink",
  secondary: "border border-wineblossom text-wineblossom hover:bg-honey-oatmilk",
  onDark: "bg-ivory-bloom text-wineblossom hover:bg-honey-oatmilk focus-visible:outline-powder-rose",
};

type Variant = keyof typeof variants;

const base =
  "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3.5 font-body text-body leading-none font-semibold transition-colors duration-150 ease-out";

/** Renders an <a> when given href (CTAs, resume), otherwise a <button>. */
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
