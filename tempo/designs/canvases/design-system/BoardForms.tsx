import { Input } from "../../../../src/design-system/primitives/Input";

export function FormsGallery() {
  return (
    <main className="min-h-full bg-white px-12 py-10 text-ink">
      <header className="mb-8 border-b border-paper-deep pb-6">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-quiet">Havn · Sistema de design · 03</p>
        <h1 className="text-[30px] font-semibold tracking-tight">Campos de formulário</h1>
        <p className="mt-2 max-w-xl text-[14px] text-ink-quiet">O Input real do projeto, no estado padrão.</p>
      </header>
      <section className="max-w-[580px] rounded-2xl border border-paper-deep p-6">
        <p className="mb-4 text-[13px] font-semibold">Input · campo de texto</p>
        <Input />
      </section>
      <p className="mt-5 max-w-[580px] rounded-xl bg-paper-warm p-5 text-[12px] leading-relaxed text-ink-quiet">
        O código também oferece label, hint, error, prefix e suffix. Ainda não encontrei usos do Input em `src/`, por isso esta galeria não inventa exemplos de formulário.
      </p>
    </main>
  );
}
