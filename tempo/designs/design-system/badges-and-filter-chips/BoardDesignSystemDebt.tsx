import { Badge } from "../../../../src/design-system/primitives/Badge";

export function BadgesFiltersDesignSystemDebt() {
  return (
    <main className="min-h-full bg-white px-9 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Status e filtros · manutenção</p>
      <h1 className="mt-3 text-[25px] font-semibold tracking-tight">Design System Debt</h1>
      <p className="mt-2 max-w-[700px] text-[12px] italic leading-relaxed text-ink-quiet">
        Os outros quadros deste canvas mostram o estado final desejado. Este lista as mudanças de código necessárias para chegar lá. O código de produção não é alterado nesta etapa.
      </p>

      <section className="mt-7 rounded-2xl border border-paper-deep p-5">
        <h2 className="text-[15px] font-semibold">As cores semânticas da Badge estão escritas como valores hexadecimais locais</h2>
        <ul className="mt-3 flex flex-col gap-1 text-[11px] leading-relaxed text-ink-quiet">
          <li><code>src/design-system/primitives/Badge.tsx:28</code> define diretamente as cores de `success`.</li>
          <li><code>src/design-system/primitives/Badge.tsx:29</code> define diretamente as cores de `warning`.</li>
          <li><code>src/design-system/primitives/Badge.tsx:30</code> define diretamente as cores de `error`.</li>
          <li><code>src/design-system/primitives/Badge.tsx:34</code> define diretamente as cores de `gold`.</li>
        </ul>
        <p className="mt-3 rounded-lg bg-paper-warm p-3 text-[11px] leading-relaxed text-ink-quiet">
          <strong>Proposta:</strong> dar nomes semânticos aos pares de fundo e texto no tema e referenciá-los na Badge, mantendo os valores atuais aprovados.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border-2 border-amber-400 p-4">
            <p className="mb-3 text-[11px] font-semibold text-amber-800">Hoje · hexadecimais locais</p>
            <div className="flex flex-wrap gap-2"><Badge variant="success">Confirmed</Badge><Badge variant="warning">Check-in today</Badge></div>
          </div>
          <div className="rounded-xl border-2 border-green-500 p-4">
            <p className="mb-3 text-[11px] font-semibold text-green-700">Alvo · mesmos valores via tokens semânticos</p>
            <div className="flex flex-wrap gap-2"><Badge variant="success">Confirmed</Badge><Badge variant="warning">Check-in today</Badge></div>
          </div>
        </div>
        <p className="mt-3 text-[10px] text-ink-quiet">Os tiles mostram a Badge de produção; o alvo preserva a aparência enquanto centraliza a origem das cores.</p>
      </section>
      <p className="mt-5 border-t border-paper-deep pt-4 text-[11px] text-ink-quiet">Declare as mudanças quando forem implementadas e mantenha os exemplos deste canvas sincronizados.</p>
    </main>
  );
}
