import { registerRoot } from "remotion";
import { reelRoot } from "../../../remotion/reel";
import { Placeholder } from "../../../themes/legalizaobra-remotion";
import { Crm } from "./crm";
import { Cta } from "./cta";
import { DarfNova } from "./darf-nova";
import { DarfPaga } from "./darf-paga";
import { Hook } from "./hook";
import { Mapa } from "./mapa";
import { MapaCrm } from "./mapa-crm";
import { Plugins } from "./plugins";

registerRoot(
  reelRoot(
    { hook: Hook, "darf-paga": DarfPaga, "darf-nova": DarfNova, mapa: Mapa, "mapa-crm": MapaCrm, crm: Crm, plugins: Plugins, cta: Cta },
    Placeholder,
  ),
);
