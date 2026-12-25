import { Canvas, Storyboard } from "tempo-sdk/canvas";
import { defineAsset } from "tempo-sdk/assets";
import { Input } from "../../../../src/design-system/primitives/Input";
import { InputsIntro } from "./BoardIntro";
import { InputApiAndState } from "./BoardApi";
import { InputsDesignSystemDebt } from "./BoardDesignSystemDebt";

export default function InputsCanvas() {
  return (
    <Canvas name="Campos de formulário">
      <Storyboard
        id="InputsIntro"
        name="Campos de formulário — Introdução"
        component={InputsIntro}
        layout={{ x: 0, y: 0, width: 900, height: 850 }}
      />
      <Storyboard
        id="InputApiAndState"
        name="Input — API e estado"
        component={InputApiAndState}
        layout={{ x: 950, y: 0, width: 1000, height: 800 }}
      />
      <Storyboard
        id="InputsDebt"
        name="Formulários — Design System Debt"
        component={InputsDesignSystemDebt}
        layout={{ x: 2000, y: 0, width: 900, height: 700 }}
      />
    </Canvas>
  );
}

defineAsset(Input, {
  libraries: ["Design System"],
  usageInstructions: "Campo de entrada de texto — suporta label, hint, error, prefix e suffix; ainda sem consumidores em src/.",
  variants: {
    "Campo padrão": { props: {} },
    "Campo desativado": { props: { disabled: true } },
  },
});
