import { defineConfig } from "@solidjs/start/config";
/* @ts-ignore */
import pkg from "@vinxi/plugin-mdx";
import type { Plugin } from "vite";
import { resolve, join } from "node:path";
import { readdirSync, statSync, writeFileSync } from "node:fs";
import remarkFrontmatter from "remark-frontmatter";
import { readSync } from "to-vfile";
import { matter } from "vfile-matter";


const { default: mdx } = pkg;


const blogPostsPlugin = (): Plugin => {
  return {
    name: "blog-posts-gen",
    async buildStart() {
      processFiles();
    },
    configureServer(server) {
      server.watcher.on("change", (filePath) => {
        if (filePath.includes("/src/routes/(personal-site)/blog")) {
          processFiles();
        }
      });
    },
  };
};

const processFiles = () => {
	const outputFile = resolve("src/data/posts.json");
	const blogDir = resolve("src/routes/(personal-site)/blog");
	const files = readdirSync(blogDir);

	const blogPosts = files
		.filter((file) => 
        statSync(join(blogDir, file)).isFile() && file.endsWith(".mdx")
        )
		.map((file) => {
                  const vfile = readSync(resolve("src/routes/(personal-site)/blog", file));
                  matter(vfile);

        return {
          ...(vfile.data.matter as object),
          slug: file.replace(".mdx", "")
        }
      });

	writeFileSync(outputFile, JSON.stringify(blogPosts, null, 2), "utf-8");
};

export default defineConfig({
  server: {
    preset: "cloudflare-pages",
    rollupConfig: {
      external: ["node:async_hooks"]
    }
  },
  extensions: ["mdx", "md"],
  vite: {
    plugins: [
      mdx.withImports({})({
        jsx: true,
        jsxImportSource: "solid-js",
        providerImportSource: "solid-mdx",
        remarkPlugins: [remarkFrontmatter]
      }),
      blogPostsPlugin()
    ]
  }
});
