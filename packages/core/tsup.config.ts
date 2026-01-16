import { defineConfig } from "tsup";

export default defineConfig({
    entry: {
        index: "src/index.ts",
        "i18n/index": "src/i18n/index.ts",
        "utils/index": "src/utils/index.ts",
    },
    format: ["esm"],
    dts: true,
    clean: true,
    external: ["react", "react-dom"],
});
