import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Unsweetened — inspired-by Black Opium notes, 20g EDP
Concentrate 4.00g: black coffee absolute 1.35g; vanilla absolute 0.95g; cedarwood oil 0.55g; patchouli oil 0.35g; jasmine absolute 0.25g; orange blossom absolute 0.20g; green pear accord 0.20g; pink pepper oil 0.15g. Perfumer's alcohol 16.00g.
Coffee leads vanilla 1.35:0.95: dark and bitter, not cafe-sweet; no caramel/cocoa. Florals and pear only lift; cedar/patchouli ground without swamping.
Use alcohol-soluble oils on a 0.01g scale; warm thick absolutes in your palm. Mix in glass: patchouli, cedar, vanilla, coffee; then jasmine, orange blossom, pear; pink pepper last. Add half the alcohol, swirl clear, add rest, bottle.
Macerate sealed and dark 14 days, shaking daily in week 1; cure 7 more days. If cloudy, chill 24h and paper-filter. Blotter check: bitter coffee first, vanilla in the drydown.
Patch test: 1 drop inside elbow, wait 24h; skip if red or itchy. Flammable; avoid eyes and broken skin.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
