import { Canvas, Storyboard } from "tempo-sdk/canvas";
import { defineAsset } from "tempo-sdk/assets";
import { Button } from "../../../../src/design-system/primitives/Button";
import { ButtonsIntro } from "./BoardIntro";
import { ButtonsVariants } from "./BoardVariants";
import { ButtonsSizes } from "./BoardSizes";
import { ButtonsDesignSystemDebt } from "./BoardDesignSystemDebt";

export default function DesignSystemButtonsCanvas() {
  return (
    <Canvas name="Botões">
      <Storyboard
        id="ButtonsIntro"
        name="Botões — Guia de uso"
        component={ButtonsIntro}
        layout={{ x: 327, y: -114, width: 850, height: 850 }}
      />
      <Storyboard
        id="ButtonsVariants"
        name="Botões — Estilos e estados"
        component={ButtonsVariants}
        layout={{ x: 1310, y: 0, width: 900, height: 950 }}
      />
      <Storyboard
        id="ButtonsSizes"
        name="Botões — Tamanhos"
        component={ButtonsSizes}
        layout={{ x: 2260, y: 0, width: 650, height: 650 }}
      />
      <Storyboard
        id="ButtonsDebt"
        name="Botões — Design System Debt"
        component={ButtonsDesignSystemDebt}
        layout={{ x: 2960, y: 0, width: 850, height: 700 }}
      />
    </Canvas>
  );
}

defineAsset(Button, {
  libraries: ["Design System"],
  usageInstructions: "Ações da interface — use para confirmar, continuar ou enviar; para navegação entre páginas use links.",
  variants: {
    "Ação principal": { props: { children: "Back to home" } },
    "Ação secundária": { props: { variant: "secondary", children: "Start exploring" } },
    "Ação escura": { props: { variant: "ink", size: "sm", children: "Read" } },
    "Ação discreta": { props: { variant: "ghost", children: "Keep trip" } },
    "Ação destrutiva": { props: { variant: "destructive", children: "Cancel trip" } },
  },
});
