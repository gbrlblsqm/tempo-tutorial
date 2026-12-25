import { Button } from "../../../../src/design-system/primitives/Button";

export function ButtonsIntro() {
  return (
    <main className="min-h-full bg-white px-10 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Havn · Sistema de design · Ações</p>
      <h1 className="mt-3 text-[28px] font-semibold tracking-tight">Como escolher um botão</h1>
      <p className="mt-3 max-w-[650px] text-[14px] leading-relaxed text-ink-quiet">
        Botões iniciam uma ação. Use um botão principal por área; escolha outro estilo quando a ação tiver menos prioridade ou puder ser destrutiva.
      </p>

      <div className="mt-8 grid grid-cols-3 gap-3">
        <section className="rounded-2xl border border-paper-deep p-4">
          <p className="mb-3 text-[12px] font-semibold">Ação principal</p>
          <Button className="max-w-[220px]">Back to home</Button>
          <p className="mt-3 text-[12px] leading-relaxed text-ink-quiet">Chama atenção para o próximo passo.</p>
        </section>
        <section className="rounded-2xl border border-paper-deep p-4">
          <p className="mb-3 text-[12px] font-semibold">Ação secundária</p>
          <Button variant="secondary" className="max-w-[220px]">Start exploring</Button>
          <p className="mt-3 text-[12px] leading-relaxed text-ink-quiet">Oferece uma alternativa com menos destaque.</p>
        </section>
        <section className="rounded-2xl border border-paper-deep p-4">
          <p className="mb-3 text-[12px] font-semibold">Ação escura</p>
          <Button variant="ink" className="max-w-[220px]">Read</Button>
          <p className="mt-3 text-[12px] leading-relaxed text-ink-quiet">Usa uma superfície escura de alto contraste.</p>
        </section>
      </div>

      <div className="mt-7 rounded-xl bg-paper-warm p-5">
        <p className="text-[13px] font-semibold">Como navegar por este guia</p>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-quiet">
          Cada quadro mostra o componente real. Primeiro veja os estilos; depois compare os três tamanhos. A faixa de dívida registra uma inconsistência do código atual sem mudar o app.
        </p>
      </div>
    </main>
  );
}
