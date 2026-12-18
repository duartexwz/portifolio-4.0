import { Link } from "react-router-dom";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import "./InkButton.css";

export const InkButton = ({
  label,
  icon = "right",
  to,
  href,
  target,
  disabled = false,
  onClick,
  className = "",
  ...props
}) => {
  const Arrow = icon === "up-right" ? ArrowUpRightIcon : ArrowRightIcon;
  const classes = ["ea-cta", icon === "up-right" && "ea-cta-diagonal", className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="ea-cta-label">{label}</span>
      <span className="ea-cta-mark" aria-hidden>
        <Arrow className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} />
        <Arrow className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} />
      </span>
    </>
  );

  // 1. Rota interna via prop `to` ou `href` começando com "/" ou "#" (sem target="_blank")
  const internalRoute =
    to ||
    (href && target !== "_blank"
      ? href.startsWith("#")
        ? `/${href}`
        : href.startsWith("/")
          ? href
          : null
      : null);

  if (internalRoute) {
    return (
      <Link
        to={internalRoute}
        className={classes}
        onClick={onClick}
        {...props}
      >
        {content}
      </Link>
    );
  }

  // 2. Link externo ou âncora (#...)
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={classes}
        onClick={onClick}
        {...props}
      >
        {content}
      </a>
    );
  }

  // 3. Botão padrão
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
};

export default InkButton;
