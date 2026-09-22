export default function ServiceImageCard({ image, title, text, dark = false }) {
  return (
    <article
      className={`overflow-hidden rounded-2xl ${
        dark ? "bg-[#191b1e] ring-1 ring-white/10" : "bg-white shadow-[0_8px_30px_rgba(19,49,58,.08)]"
      }`}
    >
      <img src={image} alt={title} className="h-44 w-full object-cover" loading="lazy" />
      <div className="p-5">
        <h3 className={`text-lg font-semibold ${dark ? "text-white" : ""}`}>{title}</h3>
        <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-[#9ca8b2]" : "text-[#64748b]"}`}>
          {text}
        </p>
      </div>
    </article>
  );
}
