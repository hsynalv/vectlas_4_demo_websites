import { Link, useNavigate } from "react-router-dom";
import { getTemplate, TEMPLATE_LIST } from "../lib/templates.js";

export default function DemoToolbar({ templateId, prevId, nextId }) {
  const navigate = useNavigate();
  const template = getTemplate(templateId);

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#0f1115]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <Link
          to="/"
          className="rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/15"
        >
          ← Demolar
        </Link>
        <p className="min-w-0 flex-1 truncate text-sm font-medium">{template?.name}</p>
        <select
          value={templateId}
          onChange={(e) => navigate(`/demo/${e.target.value}`, { replace: true })}
          className="rounded-lg border border-white/15 bg-[#171a21] px-3 py-2 text-sm"
        >
          {TEMPLATE_LIST.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          {prevId && (
            <Link
              to={`/demo/${prevId}`}
              className="rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/5"
            >
              Önceki
            </Link>
          )}
          {nextId && (
            <Link
              to={`/demo/${nextId}`}
              className="rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/5"
            >
              Sonraki
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
