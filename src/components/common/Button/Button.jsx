const VARIANTS = {
  primary:
    "bg-brand-purple text-white hover:bg-brand-purple-dark",
  dark: "bg-brand-dark text-white hover:bg-black",
  light: "bg-white text-brand-dark hover:bg-brand-cream",
  outline:
    "bg-transparent text-white border border-white/40 hover:bg-white/10",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  as: Tag = "button",
  ...props
}) {
  return (
    <Tag
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 cursor-pointer ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
