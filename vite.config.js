import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const paths = [
    "src",
    "assets",
    "components",
    "configs",
    "pages",
    "router",
    "services",
    "styles",
    "utils",
];

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: paths.reduce((acc, cur) => ({
            ...acc,
            [cur]: path.resolve(__dirname, cur === "src" ? "src" : `src/${cur}`)
        }), {})
    },
});