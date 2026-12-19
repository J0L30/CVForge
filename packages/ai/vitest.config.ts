import { fileURLToPath } from "node:url";
// @boundaries-ignore root shared Vitest config
import { createVitestProjectConfig } from "../../vitest.shared.mts";

export default createVitestProjectConfig({
	name: "@cvforge/ai",
	dirname: fileURLToPath(new URL(".", import.meta.url)),
});
