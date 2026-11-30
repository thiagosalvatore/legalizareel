import { registerRoot } from "remotion";
import { reelRoot } from "../../../remotion/reel";
import { Placeholder } from "../../../themes/legalizaobra-remotion";
import { CrmAuto } from "./crm-auto";
import { CrmBoard } from "./crm-board";
import { CrmCliente } from "./crm-cliente";
import { Cta } from "./cta";
import { DarfHome } from "./darf-home";
import { DarfNova } from "./darf-nova";
import { DarfPaga } from "./darf-paga";
import { Hook } from "./hook";
import { Intro } from "./intro";
import { MapaCrm } from "./mapa-crm";
import { MapaFiltros } from "./mapa-filtros";
import { MapaPins } from "./mapa-pins";
import { Plugins } from "./plugins";
import { PluginsControle } from "./plugins-controle";
import { Resumo } from "./resumo";

registerRoot(
  reelRoot(
    {
      hook: Hook, intro: Intro, "darf-home": DarfHome, "darf-paga": DarfPaga, "darf-nova": DarfNova,
      "mapa-filtros": MapaFiltros, "mapa-pins": MapaPins, "mapa-crm": MapaCrm, "crm-board": CrmBoard,
      "crm-auto": CrmAuto, "crm-cliente": CrmCliente, plugins: Plugins, "plugins-controle": PluginsControle,
      resumo: Resumo, cta: Cta,
    },
    Placeholder,
  ),
);
