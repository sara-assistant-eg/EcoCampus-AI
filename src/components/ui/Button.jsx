import { Link } from "react-router-dom";

/**
 * Reusable button with variants for light and dark surfaces.
 * Renders a react-router `Link` when an internal `to` route is given,
 * otherwise a plain anchor (external / anchor href) or button element.
 */
export default function Button({
  variant = "primary",
  size = "md",
  to,
  href,
  className = "",
  children,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.97]";

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-secondary to-accent text-white shadow-soft hover:-translate-y-0.5 hover:shadow-glow",
    dark: "bg-primary text-white shadow-soft hover:-translate-y-0.5 hover:bg-primary-light",
    accent: "bg-accent text-white shadow-soft hover:-translate-y-0.5 hover:bg-accent-dark",
    white:
      "bg-white text-primary shadow-soft hover:-translate-y-0.5 hover:bg-cream-light",
    outlineLight:
      "border border-white/40 text-white hover:-translate-y-0.5 hover:border-white hover:bg-white/10",
    outlineDark:
      "border border-primary/20 text-primary hover:-translate-y-0.5 hover:border-secondary hover:text-secondary",
    ghost: "text-secondary hover:bg-accent/10",
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
