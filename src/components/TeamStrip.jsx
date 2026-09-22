export default function TeamStrip({ members, dark = false }) {
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {members.map((m) => (
        <div key={m.name} className="text-center">
          <img
            src={m.photo}
            alt={m.name}
            className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-white/20"
            loading="lazy"
          />
          <p className={`mt-3 font-semibold ${dark ? "text-white" : ""}`}>{m.name}</p>
          <p className={`text-sm ${dark ? "text-[#9ca8b2]" : "text-[#64748b]"}`}>{m.role}</p>
        </div>
      ))}
    </div>
  );
}
