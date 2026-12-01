import { registerRoot } from "remotion";
import { reelRoot } from "../../../remotion/reel";
import { Placeholder } from "../../../themes/legalizaobra-remotion";
import { Cta } from "./cta";
import { DecadenciaObra } from "./decadencia-obra";
import { DecadenciaRegra } from "./decadencia-regra";
import { DecadenciaResultado } from "./decadencia-resultado";
import { GuiasMes } from "./guias-mes";
import { GuiasObra } from "./guias-obra";
import { Hook } from "./hook";
import { Intro } from "./intro";
import { Precisa } from "./precisa";
import { Resumo } from "./resumo";
import { SimuladorAtivar } from "./simulador-ativar";
import { SimuladorCliente } from "./simulador-cliente";
import { SimuladorCores } from "./simulador-cores";
import { SimuladorCrm } from "./simulador-crm";

registerRoot(
  reelRoot(
    {
      hook: Hook, intro: Intro, "decadencia-regra": DecadenciaRegra, "decadencia-resultado": DecadenciaResultado,
      "decadencia-obra": DecadenciaObra, "simulador-ativar": SimuladorAtivar, "simulador-cores": SimuladorCores,
      "simulador-cliente": SimuladorCliente, "simulador-crm": SimuladorCrm, "guias-obra": GuiasObra, "guias-mes": GuiasMes,
      precisa: Precisa, resumo: Resumo, cta: Cta,
    },
    Placeholder,
  ),
);
