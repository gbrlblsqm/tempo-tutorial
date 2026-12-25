import { Canvas } from "tempo-sdk/canvas";
import { Storyboard } from "tempo-sdk/canvas";
import { ActionButtonsGallery } from "./BoardActions";
import { StatusFiltersGallery } from "./BoardStatusFilters";
import { FormsGallery } from "./BoardForms";

export default function DesignSystemCanvas() {
  return (
    <Canvas name="Design system">
      <Storyboard
        id="ActionButtonsGallery"
        name="Botões de ação"
        component={ActionButtonsGallery}
        layout={{ x: -10, y: -41, width: 1200, height: 680 }}
      />
      <Storyboard
        id="StatusFiltersGallery"
        name="Status e filtros"
        component={StatusFiltersGallery}
        layout={{ x: 1240, y: 0, width: 1200, height: 680 }}
      />
      <Storyboard
        id="FormsGallery"
        name="Campos de formulário"
        component={FormsGallery}
        layout={{ x: 0, y: 730, width: 1200, height: 680 }}
      />
    </Canvas>
  );
}
