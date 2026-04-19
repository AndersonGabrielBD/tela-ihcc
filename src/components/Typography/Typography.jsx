import styles from "./Typography.module.css";

const defaultTag = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  body: "p",
  caption: "span",
  label: "label",
};

export default function Typography({
  variant = "body",
  as,
  className = "",
  children,
  htmlFor,
}) {
  const Component = as ?? defaultTag[variant] ?? "span";
  const variantClass = styles[variant] ?? styles.body;

  return (
    <Component
      className={`${variantClass} ${className}`.trim()}
      {...(htmlFor !== undefined ? { htmlFor } : {})}
    >
      {children}
    </Component>
  );
}
