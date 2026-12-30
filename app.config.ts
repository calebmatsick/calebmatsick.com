import { defineConfig } from "@solidjs/start/config";
/* @ts-ignore */
import pkg from "@vinxi/plugin-mdx";
import type { Plugin } from "vite";
import { basename, resolve, join } from "node:path";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import remarkFrontmatter from "remark-frontmatter";
import { readSync } from "to-vfile";
import { matter } from "vfile-matter";

const { default: mdx } = pkg;

const BLOG_DIR_SEGMENT = "/src/routes/(personal-site)/blog";

const blogPostsPlugin = (): Plugin => {
  return {
    name: "blog-posts-gen",
    async buildStart() {
      processFiles();
    },
    configureServer(server) {
      const handleFileEvent = (filePath: string) => {
        if (
          filePath.includes(BLOG_DIR_SEGMENT) &&
          filePath.endsWith(".mdx") &&
          !basename(filePath).startsWith("_")
        ) {
          processFiles();
        }
      };

      server.watcher.on("add", handleFileEvent);
      server.watcher.on("change", handleFileEvent);
      server.watcher.on("unlink", handleFileEvent);
    },
  };
};

const normalizeDate = (rawDate: unknown): string => {
  if (rawDate instanceof Date && !Number.isNaN(rawDate.getTime())) {
    return rawDate.toISOString().slice(0, 10);
  }
  if (typeof rawDate === "string") {
    return rawDate.trim().slice(0, 10);
  }
  return "";
};

const computeReadingTime = (rawMdx: string): number => {
  const body = rawMdx.replace(/^---[\s\S]*?---/, "").trim();
  const wordCount = body ? body.split(/\s+/).filter(Boolean).length : 0;
  return Math.max(1, Math.ceil(wordCount / 200));
};

const processFiles = () => {
  const outputFile = resolve("src/data/posts.json");
  const blogDir = resolve("src/routes/(personal-site)/blog");
  const files = readdirSync(blogDir);

  const blogPosts = files
    .filter(
      (file) =>
        statSync(join(blogDir, file)).isFile() &&
        file.endsWith(".mdx") &&
        !file.startsWith("_")
    )
    .map((file) => {
      const fullPath = resolve(blogDir, file);
      const vfile = readSync(fullPath);
      matter(vfile);

      const frontmatter = (vfile.data.matter ?? {}) as Record<string, unknown>;
      const rawContent = readFileSync(fullPath, "utf-8");

      const tags = Array.isArray(frontmatter.tags)
        ? frontmatter.tags.map((tag) => String(tag))
        : [];

      return {
        title: typeof frontmatter.title === "string" ? frontmatter.title : file.replace(".mdx", ""),
        date: normalizeDate(frontmatter.date),
        tags,
        ...(typeof frontmatter.description === "string"
          ? { description: frontmatter.description }
          : {}),
        draft: Boolean(frontmatter.draft ?? false),
        readingTime: computeReadingTime(rawContent),
        ...(typeof frontmatter.featuredImage === "string"
          ? { featuredImage: frontmatter.featuredImage }
          : {}),
        ...(typeof frontmatter.featuredImageDesc === "string"
          ? { featuredImageDesc: frontmatter.featuredImageDesc }
          : {}),
        slug: file.replace(".mdx", ""),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  writeFileSync(outputFile, JSON.stringify(blogPosts, null, 2) + "\n", "utf-8");
};

export default defineConfig({
  server: {
    preset: "cloudflare-pages",
    compatibilityDate: "2026-12-01",
    rollupConfig: {
      external: ["node:async_hooks"],
    },
  },
  extensions: ["mdx", "md"],
  vite: {
    plugins: [
      mdx.withImports({})({
        jsx: true,
        jsxImportSource: "solid-js",
        providerImportSource: "solid-mdx",
        remarkPlugins: [remarkFrontmatter],
      }),
      blogPostsPlugin(),
    ],
  },
});
