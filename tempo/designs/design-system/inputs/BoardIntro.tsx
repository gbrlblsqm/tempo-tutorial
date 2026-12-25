import { Input } from "../../../../src/design-system/primitives/Input";

export function InputsIntro() {
  return (
    <main className="min-h-full bg-white px-10 py-9 text-ink">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Havn · Sistema de design · Formulários</p>
      <h1 className="mt-3 text-[28px] font-semibold tracking-tight">Campo de texto</h1>
      <p className="mt-3 max-w-[680px] text-[13px] leading-relaxed text-ink-quiet">
        Este é o Input de produção. O campo abaixo mostra seu estado padrão sem inventar rótulos ou dados de formulário.
      </p>
      <section className="mt-8 rounded-2xl border border-paper-deep p-6">
        <p className="mb-4 text-[12px] font-semibold">Estado padrão do componente</p>
        <div className="max-w-[480px]"><Input /></div>
      </section>
      <section className="mt-4 rounded-2xl bg-paper-warm p-5">
        <p className="text-[13px] font-semibold">API disponível no código</p>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-quiet">
          `label`, `hint`, `error`, `prefix` e `suffix` são opcionais. O app ainda não usa esse componente em `src/`, então os quadros seguintes documentam somente a API e o estado vazio.
        </p>
      </section>
    </main>
  );
}
