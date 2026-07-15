/**
 * Figma-la irundhu export panna image varaikkum,
 * idhu oru gradient placeholder-a kaatum.
 * src kudutha odane andha image automatic-a load aagum.
 */
export default function ImagePlaceholder({
  src,
  alt = "",
  className = "",
  from = "from-brand-lilac",
  to = "to-brand-purple",
}) {
  if (src) {
    return <img src={src} alt={alt} className={className} loading="lazy" />;
  }
  return (
    <div
      className={`bg-gradient-to-br ${from} ${to} flex items-center justify-center text-white/70 text-xs font-medium ${className}`}
    >
      {alt || "image"}
    </div>
  );
}
