import { Input } from "../../../../src/design-system/primitives/Input";

export function InputApiAndState() {
  return (
    <main className="min-h-full bg-white px-10 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Input · API e estado</p>
      <h1 className="mt-3 text-[26px] font-semibold tracking-tight">Props disponíveis no componente</h1>
      <p className="mt-2 max-w-[720px] text-[13px] leading-relaxed text-ink-quiet">
        A implementação aceita cinco props próprias além das props HTML de input. Como ainda não há chamadas em `src/`, mantemos os valores de conteúdo em branco.
      </p>

      <div className="mt-7 grid grid-cols-2 gap-4">
        <section className="rounded-2xl border border-paper-deep p-5">
          <p className="text-[12px] font-semibold">Padrão</p>
          <div className="mt-4"><Input /></div>
          <p className="mt-3 text-[11px] text-ink-quiet">Estado atual do campo.</p>
        </section>
        <section className="rounded-2xl border border-paper-deep p-5">
          <p className="text-[12px] font-semibold">Desativado</p>
          <div className="mt-4"><Input disabled /></div>
          <p className="mt-3 text-[11px] text-ink-quiet">Usa a prop HTML `disabled`.</p>
        </section>
      </div>

      <section className="mt-5 rounded-2xl bg-paper-warm p-5">
        <p className="text-[12px] font-semibold">Props próprias declaradas</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[12px] text-ink-quiet">
          <p><code>label?</code> — rótulo acima do campo</p>
          <p><code>hint?</code> — instrução quando não há erro</p>
          <p><code>error?</code> — mensagem de erro e borda de alerta</p>
          <p><code>prefix?</code> — conteúdo React antes do texto</p>
          <p><code>suffix?</code> — conteúdo React depois do texto</p>
        </div>
      </section>
    </main>
  );
}
