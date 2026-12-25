import type { ReactNode } from "react";
import { Button, type ButtonVariant } from "../../../../src/design-system/primitives/Button";

const outlineFromStyleMap = "outline" as unknown as ButtonVariant;

export function ButtonsVariants() {
  return (
    <main className="min-h-full bg-white px-10 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Ações · estilos</p>
      <h1 className="mt-3 text-[26px] font-semibold tracking-tight">Escolha o estilo pela intenção</h1>
      <p className="mt-2 max-w-[680px] text-[13px] leading-relaxed text-ink-quiet">
        Os seis nomes abaixo vêm do mapa de estilos do componente. O estilo “Outline” é usado no app, mas o tipo TypeScript tem outro nome; veja a dívida registrada no último quadro.
      </p>

      <div className="mt-7 grid grid-cols-2 gap-3">
        <StyleCard title="Primary · ação principal" note="Use para o passo mais importante desta área.">
          <Button className="max-w-[250px]">Reserve</Button>
        </StyleCard>
        <StyleCard title="Secondary · alternativa leve" note="Reduz o peso visual sem parecer desativado.">
          <Button variant="secondary" className="max-w-[250px]">Start exploring</Button>
        </StyleCard>
        <StyleCard title="Ink · superfície escura" note="Ação secundária com contraste alto.">
          <Button variant="ink" className="max-w-[250px]">Send message</Button>
        </StyleCard>
        <StyleCard title="Ghost · ação discreta" note="Ação de baixo destaque, comum ao lado de outra ação.">
          <Button variant="ghost" className="max-w-[250px]">Keep trip</Button>
        </StyleCard>
        <StyleCard title="Destructive · ação perigosa" note="Reserve para ações que removem ou cancelam algo.">
          <Button variant="destructive" className="max-w-[250px]">Cancel trip</Button>
        </StyleCard>
        <StyleCard title="Outline · contorno" note="Valor usado no app; o tipo ainda não o aceita.">
          <Button variant={outlineFromStyleMap} className="max-w-[250px]">Browse stays</Button>
        </StyleCard>
      </div>

      <div className="mt-6 rounded-xl border border-paper-deep p-5">
        <p className="text-[13px] font-semibold">Estados disponíveis</p>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="mb-2 text-[11px] text-ink-quiet">Carregando (`loading`)</p>
            <Button loading className="max-w-[250px]">Start searching</Button>
          </div>
          <div>
            <p className="mb-2 text-[11px] text-ink-quiet">Desativado (`disabled`)</p>
            <Button disabled className="max-w-[250px]">Browse stays</Button>
          </div>
        </div>
      </div>
    </main>
  );
}

function StyleCard({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-paper-deep p-4">
      <p className="text-[12px] font-semibold">{title}</p>
      <p className="mt-1 min-h-[32px] text-[11px] leading-relaxed text-ink-quiet">{note}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}
