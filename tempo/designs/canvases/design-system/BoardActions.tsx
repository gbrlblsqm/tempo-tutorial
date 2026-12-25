import { Button } from "../../../../src/design-system/primitives/Button";

export function ActionButtonsGallery() {
  return (
    <main className="min-h-full bg-white px-12 py-10 text-ink">
      <header className="mb-9 flex items-end justify-between border-b border-paper-deep pb-6">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">
            Havn · Sistema de design · 01
          </p>
          <h1 className="text-[30px] font-semibold tracking-tight">Botões de ação</h1>
          <p className="mt-2 max-w-xl text-[14px] text-ink-quiet">
            Esta galeria usa o componente Button real do app.
          </p>
        </div>
        <span className="rounded-full border border-paper-deep px-3 py-1 text-[12px] font-medium text-ink-quiet">
          Componente real
        </span>
      </header>

      <div className="grid grid-cols-3 gap-5">
        <div className="rounded-2xl border border-paper-deep p-5">
          <p className="mb-4 text-[12px] font-semibold text-ink-quiet">Principal · md</p>
          <Button className="max-w-[220px]">Back to home</Button>
        </div>
        <div className="rounded-2xl border border-paper-deep p-5">
          <p className="mb-4 text-[12px] font-semibold text-ink-quiet">Secundário · md</p>
          <Button variant="secondary" className="max-w-[220px]">Start exploring</Button>
        </div>
        <div className="rounded-2xl border border-paper-deep p-5">
          <p className="mb-4 text-[12px] font-semibold text-ink-quiet">Escuro · sm</p>
          <Button variant="ink" size="sm" className="max-w-[220px]">Read</Button>
        </div>
      </div>

      <p className="mt-7 border-l-2 border-accent pl-4 text-[13px] leading-relaxed text-ink-quiet">
        Esta visão geral cresce junto com os quadros das famílias. Já estão chegando os rótulos de status e filtros; depois virão os campos de formulário.
      </p>
    </main>
  );
}
