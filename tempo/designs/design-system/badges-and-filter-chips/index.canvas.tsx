import { Canvas, Storyboard } from "tempo-sdk/canvas";
import { defineAsset } from "tempo-sdk/assets";
import { Badge } from "../../../../src/design-system/primitives/Badge";
import { FilterChip } from "../../../../src/design-system/components/FilterChip";
import { BadgesAndFiltersIntro } from "./BoardIntro";
import { BadgeVariants } from "./BoardBadgeVariants";
import { FilterChipStates } from "./BoardFilterChipStates";
import { BadgesFiltersDesignSystemDebt } from "./BoardDesignSystemDebt";

export default function BadgesAndFilterChipsCanvas() {
  return (
    <Canvas name="Status e filtros">
      <Storyboard
        id="BadgesAndFiltersIntro"
        name="Status e filtros — Introdução"
        component={BadgesAndFiltersIntro}
        layout={{ x: 0, y: 0, width: 800, height: 850 }}
      />
      <Storyboard
        id="BadgeVariants"
        name="Badge — Variantes"
        component={BadgeVariants}
        layout={{ x: 850, y: 0, width: 1000, height: 900 }}
      />
      <Storyboard
        id="FilterChipStates"
        name="FilterChip — Estados e contagem"
        component={FilterChipStates}
        layout={{ x: 1900, y: 0, width: 850, height: 800 }}
      />
      <Storyboard
        id="BadgesFiltersDebt"
        name="Status e filtros — Design System Debt"
        component={BadgesFiltersDesignSystemDebt}
        layout={{ x: 2850, y: 0, width: 850, height: 700 }}
      />
    </Canvas>
  );
}

defineAsset(Badge, {
  libraries: ["Design System"],
  usageInstructions: "Rótulo compacto de estado — use para status curtos de reservas e conteúdo, não para ações clicáveis.",
  variants: {
    Confirmed: { props: { children: "Confirmed", variant: "success" } },
    "Check-in today": { props: { children: "Check-in today", variant: "warning", pulse: true } },
    Past: { props: { children: "Past", variant: "muted" } },
    Cancelled: { props: { children: "Cancelled", variant: "error" } },
  },
});

defineAsset(FilterChip, {
  libraries: ["Design System"],
  usageInstructions: "Botão para escolher ou remover um filtro de busca — use na barra de filtros, não como rótulo passivo de status.",
  variants: {
    Price: { props: { label: "Price" } },
    "Type of place active": { props: { label: "Type of place", active: true } },
    "Beds with count": { props: { label: "Beds", count: 2, active: true } },
  },
});
