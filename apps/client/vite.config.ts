import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const host = process.env.TAURI_DEV_HOST;

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
            "@daymark/core": path.resolve(__dirname, "../../packages/core/src"),
            "@daymark/ui": path.resolve(__dirname, "../../packages/ui/src"),
        },
    },
    // Vite options tailored for Tauri development
    clearScreen: false,
    server: {
        port: 1420,
        strictPort: true,
        host: host || false,
        hmr: host
            ? {
                protocol: "ws",
                host,
                port: 1421,
            }
            : undefined,
        watch: {
            // Ignore watching src-tauri to avoid reload on Rust changes
            ignored: ["**/src-tauri/**"],
        },
    },
    build: {
        // Tauri supports es2021
        target:
            process.env.TAURI_ENV_PLATFORM === "windows" ? "chrome105" : "safari14",
        // Disable minification in dev
        minify: !process.env.TAURI_ENV_DEBUG ? "esbuild" : false,
        sourcemap: !!process.env.TAURI_ENV_DEBUG,
    },
});
