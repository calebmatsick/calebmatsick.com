import { A } from "@solidjs/router";
import posts from "~/data/posts.json";

export default function Home() {
  return (
      <div class="text-beige/80">
        <header class="bg-forest-500 py-4">
          <h1 class="text-4xl font-serif">Blog Posts</h1>
        </header>
          <For each={posts}>
            {post => (
              <a href={`/blog/${post.slug}`} class="block py-2 text-xl underline hover:text-forest-700">
                {post.title}
              </a>
            )}
          </For>
      </div>
  );
}
