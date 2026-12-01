import { registerRoot } from "remotion";
import { reelRoot } from "../../../remotion/reel";
import { Placeholder } from "../../../themes/legalizaobra-remotion";
import { Cta } from "./cta";
import { Decadencia } from "./decadencia";
import { GuiasMes } from "./guias-mes";
import { GuiasObra } from "./guias-obra";
import { Hook } from "./hook";
import { Precisa } from "./precisa";
import { Simulador } from "./simulador";
import { SimuladorLead } from "./simulador-lead";

registerRoot(
  reelRoot(
    {
      hook: Hook,
      decadencia: Decadencia,
      simulador: Simulador,
      "simulador-lead": SimuladorLead,
      "guias-obra": GuiasObra,
      "guias-mes": GuiasMes,
      precisa: Precisa,
      cta: Cta,
    },
    Placeholder,
  ),
);
