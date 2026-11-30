import { registerRoot } from "remotion";
import { reelRoot } from "../../../remotion/reel";
import { Placeholder } from "../../../themes/legalizaobra-remotion";
import { Enter, Hits, Mocks } from "./scenes";

registerRoot(reelRoot({ enter: Enter, hits: Hits, mocks: Mocks }, Placeholder));
