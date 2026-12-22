/* eslint-disable @next/next/no-img-element */

type LogoProps = {
  kind?: "main" | "stacked" | "symbol";
  on?: "light" | "dark" | "orange"; // the background behind the logo
  width?: number;
  eager?: boolean; // true for the header, so it loads first
  className?: string;
  alt?: string; // use "" when the logo is only decoration
};

const files = {
  main: {
    light: "goat-solutions-logo-full-colour",
    dark: "goat-solutions-logo-for-dark-backgrounds",
    orange: "goat-solutions-logo-white",
  },
  stacked: {
    light: "goat-solutions-stacked-full-colour",
    dark: "goat-solutions-stacked-for-dark-backgrounds",
    orange: "goat-solutions-stacked-white",
  },
  symbol: {
    light: "goat-solutions-symbol-orange",
    dark: "goat-solutions-symbol-orange",
    orange: "goat-solutions-symbol-white",
  },
} as const;

const ratio = { main: 639.4 / 200, stacked: 395.4 / 454, symbol: 1 } as const;

export function Logo({
  kind = "main",
  on = "light",
  width = 160,
  eager = false,
  className,
  alt = "Goat Solutions",
}: LogoProps) {
  const small = kind === "symbol" && width < 40 && on !== "orange";
  const file = small ? "goat-solutions-symbol-small-sizes-orange" : files[kind][on];

  return (
    <img
      src={`/brand/${file}.svg`}
      alt={alt}
      width={width}
      height={Math.round(width / ratio[kind])}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
