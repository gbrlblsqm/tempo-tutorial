import { Badge } from "../../../../src/design-system/primitives/Badge";
import { FilterChip } from "../../../../src/design-system/components/FilterChip";

export function BadgesAndFiltersIntro() {
  return (
    <main className="min-h-full bg-white px-10 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Havn · Sistema de design · Rótulos</p>
      <h1 className="mt-3 text-[27px] font-semibold tracking-tight">Status e filtros</h1>
      <p className="mt-3 max-w-[650px] text-[13px] leading-relaxed text-ink-quiet">
        Badges comunicam estado de forma compacta. FilterChip é interativo: ajuda a escolher filtros e mostra quando um está ativo.
      </p>

      <section className="mt-8 rounded-2xl border border-paper-deep p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-semibold">Badge · estado da reserva</p>
            <p className="mt-1 text-[11px] text-ink-quiet">Use junto ao item cujo estado ele descreve.</p>
          </div>
          <Badge variant="success">Confirmed</Badge>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge variant="success">Confirmed</Badge>
          <Badge variant="warning" pulse>Check-in today</Badge>
          <Badge variant="muted">Past</Badge>
          <Badge variant="error">Cancelled</Badge>
        </div>
      </section>

      <section className="mt-4 rounded-2xl border border-paper-deep p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-semibold">FilterChip · escolhas de busca</p>
            <p className="mt-1 text-[11px] text-ink-quiet">O contorno escuro mostra um filtro selecionado.</p>
          </div>
          <span className="text-[11px] font-medium text-ink-quiet">controle interativo</span>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <FilterChip label="Price" />
          <FilterChip label="Type of place" active />
          <FilterChip label="Beds" count={2} active />
        </div>
      </section>
      <p className="mt-5 text-[11px] leading-relaxed text-ink-quiet">As amostras usam os dois componentes exportados pelo app. Não há um componente Tag separado em src/.</p>
    </main>
  );
}
