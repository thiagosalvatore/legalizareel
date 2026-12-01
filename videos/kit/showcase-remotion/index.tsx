import { registerRoot } from "remotion";
import { reelRoot } from "../../../remotion/reel";
import { Placeholder } from "../../../themes/legalizaobra-remotion";
import { Enter, Forms, Hits, Mocks, Pages } from "./scenes";

registerRoot(reelRoot({ enter: Enter, hits: Hits, mocks: Mocks, pages: Pages, forms: Forms }, Placeholder));
