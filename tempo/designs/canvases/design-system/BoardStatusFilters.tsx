import { Badge } from "../../../../src/design-system/primitives/Badge";
import { FilterChip } from "../../../../src/design-system/components/FilterChip";

export function StatusFiltersGallery() {
  return (
    <main className="min-h-full bg-white px-12 py-10 text-ink">
      <header className="mb-8 border-b border-paper-deep pb-6">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Havn · Sistema de design · 02</p>
        <h1 className="text-[30px] font-semibold tracking-tight">Status e filtros</h1>
        <p className="mt-2 max-w-xl text-[14px] text-ink-quiet">Dois controles reais: o Badge informa; o FilterChip permite escolher.</p>
      </header>
      <div className="grid grid-cols-2 gap-5">
        <section className="rounded-2xl border border-paper-deep p-6">
          <p className="text-[13px] font-semibold">Badge · status de reserva</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge variant="success">Confirmed</Badge>
            <Badge variant="warning" pulse>Check-in today</Badge>
            <Badge variant="muted">Past</Badge>
            <Badge variant="error">Cancelled</Badge>
          </div>
          <p className="mt-5 text-[12px] text-ink-quiet">Use como rótulo curto; não é um botão.</p>
        </section>
        <section className="rounded-2xl border border-paper-deep p-6">
          <p className="text-[13px] font-semibold">FilterChip · busca</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <FilterChip label="Price" />
            <FilterChip label="Type of place" active />
            <FilterChip label="Beds" count={2} active />
          </div>
          <p className="mt-5 text-[12px] text-ink-quiet">Use para selecionar filtros e exibir uma contagem quando ela existir.</p>
        </section>
      </div>
    </main>
  );
}
