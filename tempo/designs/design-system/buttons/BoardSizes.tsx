import { Button } from "../../../../src/design-system/primitives/Button";

export function ButtonsSizes() {
  return (
    <main className="min-h-full bg-white px-9 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Ações · tamanhos</p>
      <h1 className="mt-3 text-[25px] font-semibold tracking-tight">Três alturas para três contextos</h1>
      <p className="mt-2 text-[13px] leading-relaxed text-ink-quiet">
        O tamanho muda altura, espaçamento e tipografia. Em telas pequenas, prefira o controle menor quando a área estiver apertada.
      </p>

      <div className="mt-7 flex flex-col gap-4">
        <SizeRow title="sm · h-9" detail="Ações compactas e controles de apoio.">
          <Button size="sm" className="max-w-[220px]">Read</Button>
        </SizeRow>
        <SizeRow title="md · h-11 · padrão" detail="Tamanho padrão para a maioria das ações.">
          <Button size="md" className="max-w-[220px]">Back to home</Button>
        </SizeRow>
        <SizeRow title="lg · h-12" detail="Ação de destaque em áreas principais.">
          <Button size="lg" className="max-w-[220px]">Reserve</Button>
        </SizeRow>
      </div>
      <p className="mt-6 rounded-xl bg-paper-warm p-4 text-[12px] leading-relaxed text-ink-quiet">
        Os exemplos mantêm a largura completa definida pelo componente dentro de cada limite de demonstração.
      </p>
    </main>
  );
}

function SizeRow({ title, detail, children }: { title: string; detail: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-[1fr_220px] items-center gap-4 rounded-xl border border-paper-deep p-4">
      <div>
        <p className="text-[12px] font-semibold">{title}</p>
        <p className="mt-1 text-[11px] text-ink-quiet">{detail}</p>
      </div>
      {children}
    </section>
  );
}
