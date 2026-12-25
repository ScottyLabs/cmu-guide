// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import svelte from "@astrojs/svelte";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkOnlyIfLatex from "./src/utils/remarkOnlyIfLatex";

// https://astro.build/config
export default defineConfig({
	site: "https://cmu.guide",
	redirects: {
		"/loaintro": "/leaves-of-absence",
		"/loabefore": "/leaves-of-absence/loabefore",
		"/loahearing": "/leaves-of-absence/loahearing",
		"/loahome": "/leaves-of-absence/loahome",
		"/loaplanning": "/leaves-of-absence/loaplanning",
		"/loareturn": "/leaves-of-absence/loareturn",
		"/loaresources": "/leaves-of-absence/loaresources",
	},
	markdown: {
		remarkPlugins: [remarkMath, remarkOnlyIfLatex],
		rehypePlugins: [rehypeKatex],
	},
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		mdx({
			remarkPlugins: [remarkMath, remarkOnlyIfLatex],
			rehypePlugins: [rehypeKatex],
		}),
		svelte(),
	],
});
