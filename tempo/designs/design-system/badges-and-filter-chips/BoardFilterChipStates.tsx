import { FilterChip } from "../../../../src/design-system/components/FilterChip";

export function FilterChipStates() {
  return (
    <main className="min-h-full bg-white px-10 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">FilterChip · estados e contagem</p>
      <h1 className="mt-3 text-[26px] font-semibold tracking-tight">Um filtro, dois estados</h1>
      <p className="mt-2 max-w-[680px] text-[13px] leading-relaxed text-ink-quiet">
        O estado ativo recebe fundo morno e contorno escuro. A contagem só aparece quando `count` é maior que zero.
      </p>

      <section className="mt-7 rounded-2xl border border-paper-deep p-5">
        <p className="text-[12px] font-semibold">Sem contagem</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <FilterChip label="Price" />
          <FilterChip label="Type of place" active />
        </div>
        <p className="mt-3 text-[11px] text-ink-quiet">Inativo: fundo branco e borda clara. Ativo: fundo `paper-warm` e borda `ink`.</p>
      </section>

      <section className="mt-4 rounded-2xl border border-paper-deep p-5">
        <p className="text-[12px] font-semibold">Com contagem</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <FilterChip label="Beds" count={2} />
          <FilterChip label="Beds" count={2} active />
          <FilterChip label="Amenities" count={5} active />
        </div>
        <p className="mt-3 text-[11px] text-ink-quiet">A bolha usa `accent` quando inativa e `ink` quando ativa.</p>
      </section>
      <div className="mt-5 rounded-xl bg-paper-warm p-4 text-[11px] leading-relaxed text-ink-quiet">
        `Price`, `Type of place`, `Beds` e `Amenities` são rótulos presentes nos quadros de busca do projeto.
      </div>
    </main>
  );
}
