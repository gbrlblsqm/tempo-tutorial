import { Button, type ButtonVariant } from "../../../../src/design-system/primitives/Button";

const outlineFromStyleMap = "outline" as unknown as ButtonVariant;

export function ButtonsDesignSystemDebt() {
  return (
    <main className="min-h-full bg-white px-9 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Ações · manutenção</p>
      <h1 className="mt-3 text-[25px] font-semibold tracking-tight">Design System Debt</h1>
      <p className="mt-2 max-w-[700px] text-[12px] italic leading-relaxed text-ink-quiet">
        Os outros quadros deste canvas mostram o estado final desejado. Este lista as mudanças de código necessárias para chegar lá. O código de produção não é alterado nesta etapa.
      </p>

      <section className="mt-7 rounded-2xl border border-paper-deep p-5">
        <h2 className="text-[15px] font-semibold">O nome do estilo de contorno diverge entre tipo e implementação</h2>
        <ul className="mt-3 flex flex-col gap-1 text-[11px] leading-relaxed text-ink-quiet">
          <li><code>src/design-system/primitives/Button.tsx:9</code> declara `outline-solid` no tipo.</li>
          <li><code>src/design-system/primitives/Button.tsx:39</code> implementa `outline` no mapa de estilos.</li>
          <li><code>src/App.tsx:28</code>, <code>src/pages/SearchPage.tsx:63,103</code>, <code>src/pages/ListingDetailPage.tsx:194,230</code> e <code>src/pages/TripDetailPage.tsx:213</code> usam `outline`.</li>
          <li>O typecheck já acusa a chave `outline` como incompatível com `Record&lt;ButtonVariant, string&gt;`.</li>
        </ul>
        <p className="mt-3 rounded-lg bg-paper-warm p-3 text-[11px] leading-relaxed text-ink-quiet">
          <strong>Proposta:</strong> alinhar o nome no tipo público e no mapa sem alterar a aparência atual; depois atualizar os exemplos e validar o typecheck.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border-2 border-red-400 p-4">
            <p className="mb-3 text-[11px] font-semibold text-red-700">Antes · contrato divergente</p>
            <Button variant={outlineFromStyleMap} className="max-w-[230px]">Browse stays</Button>
          </div>
          <div className="rounded-xl border-2 border-green-500 p-4">
            <p className="mb-3 text-[11px] font-semibold text-green-700">Depois · proposta, aparência preservada</p>
            <Button variant={outlineFromStyleMap} className="max-w-[230px]">Browse stays</Button>
          </div>
        </div>
        <p className="mt-3 text-[10px] text-ink-quiet">Os dois tiles renderizam o Button de produção; o cast só mantém visível o valor que já existe no mapa enquanto a proposta não é aplicada.</p>
      </section>
    </main>
  );
}
