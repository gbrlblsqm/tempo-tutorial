import { Badge } from "../../../../src/design-system/primitives/Badge";

const variants = [
  { name: "default", description: "Rótulo neutro", children: "Past" },
  { name: "success", description: "Confirmação", children: "Confirmed" },
  { name: "warning", description: "Atenção", children: "Check-in today", pulse: true },
  { name: "error", description: "Problema ou cancelamento", children: "Cancelled" },
  { name: "muted", description: "Estado passado ou secundário", children: "Past" },
  { name: "accent", description: "Destaque da marca", children: "Confirmed" },
  { name: "ink", description: "Rótulo escuro", children: "Confirmed" },
  { name: "gold", description: "Rótulo dourado", children: "Confirmed" },
] as const;

export function BadgeVariants() {
  return (
    <main className="min-h-full bg-white px-10 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Badge · variantes</p>
      <h1 className="mt-3 text-[26px] font-semibold tracking-tight">Oito tons, um rótulo passivo</h1>
      <p className="mt-2 max-w-[680px] text-[13px] leading-relaxed text-ink-quiet">
        A variante escolhe a cor. `pulse` anima a badge de aviso quando há uma situação que pede atenção no dia atual.
      </p>
      <div className="mt-7 grid grid-cols-2 gap-3">
        {variants.map((item) => (
          <section key={item.name} className="flex items-center justify-between gap-4 rounded-xl border border-paper-deep p-4">
            <div>
              <p className="text-[12px] font-semibold">{item.name}</p>
              <p className="mt-1 text-[11px] text-ink-quiet">{item.description}</p>
            </div>
            <Badge variant={item.name} pulse={"pulse" in item ? item.pulse : false}>
              {item.children}
            </Badge>
          </section>
        ))}
      </div>
    </main>
  );
}
