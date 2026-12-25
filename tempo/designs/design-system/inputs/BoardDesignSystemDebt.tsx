import { Input } from "../../../../src/design-system/primitives/Input";

export function InputsDesignSystemDebt() {
  return (
    <main className="min-h-full bg-white px-9 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Formulários · manutenção</p>
      <h1 className="mt-3 text-[25px] font-semibold tracking-tight">Design System Debt</h1>
      <p className="mt-2 max-w-[720px] text-[12px] italic leading-relaxed text-ink-quiet">
        Os outros quadros deste canvas mostram o estado final desejado. Este lista as mudanças de código necessárias para chegar lá. O código de produção não é alterado nesta etapa.
      </p>

      <section className="mt-6 rounded-2xl border border-paper-deep p-5">
        <h2 className="text-[15px] font-semibold">O anel de foco usa valores rgba locais</h2>
        <ul className="mt-3 flex flex-col gap-1 text-[11px] leading-relaxed text-ink-quiet">
          <li><code>src/design-system/primitives/Input.tsx:39</code> define o anel de foco padrão com rgba literal.</li>
          <li><code>src/design-system/primitives/Input.tsx:43</code> define outro rgba literal para o estado de erro.</li>
        </ul>
        <p className="mt-3 rounded-lg bg-paper-warm p-3 text-[11px] leading-relaxed text-ink-quiet">
          <strong>Proposta:</strong> centralizar os dois anéis na camada de tokens semânticos, mantendo os valores atuais até que a aparência seja revista.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border-2 border-amber-400 p-4">
            <p className="mb-3 text-[11px] font-semibold text-amber-800">Hoje · valores no componente</p>
            <Input />
          </div>
          <div className="rounded-xl border-2 border-green-500 p-4">
            <p className="mb-3 text-[11px] font-semibold text-green-700">Alvo · origem centralizada, aparência preservada</p>
            <Input />
          </div>
        </div>
        <p className="mt-3 text-[10px] text-ink-quiet">Os tiles usam o Input real; não simulam estados de foco sem interação do usuário.</p>
      </section>

      <section className="mt-4 rounded-xl border border-paper-deep p-4">
        <h2 className="text-[13px] font-semibold">O componente não tem consumidores em `src/`</h2>
        <p className="mt-2 text-[11px] leading-relaxed text-ink-quiet">
          Evidência: <code>src/design-system/primitives/Input.tsx:14</code> exporta o componente; a varredura de `src/pages/` não encontrou importação ou uso JSX de `Input`.
        </p>
        <p className="mt-2 text-[11px] leading-relaxed text-ink-quiet"><strong>Proposta:</strong> comparar a API com um formulário real antes de adotá-lo ou ampliá-lo.</p>
      </section>
    </main>
  );
}
