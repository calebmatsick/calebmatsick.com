import { A, useSearchParams, useNavigate } from "@solidjs/router";
import { createSignal, createEffect } from "solid-js";
import posts from "~/data/posts.json";

export default function Articles() {
  const [selectedTag, setSelectedTag] = createSignal(null);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const allTags =[... new Set(posts.flatMap(post => post.tags))]

  const filteredPosts = () => selectedTag() ? posts.filter(post => post.tags.includes(selectedTag())) : posts;

  createEffect(() => {
    if (selectedTag()) {
      setSearchParams({ tag: selectedTag() }, { replace: true });
    } else {
      navigate("/articles", { replace: true });
    }
  });

  return (
      <div class="flex flex-row text-beige/80">
      <div class="flex flex-col">
        <header class="bg-forest-500">
          <h1 class="text-4xl font-serif">Blog Posts</h1>
        </header>
          <For each={filteredPosts()}>
            {post => (
              <A href={`/blog/${post.slug}`} class="block py-2 text-xl underline hover:text-forest-700">
                {post.title}
              </A>
            )}
          </For>
      </div>
        <h1 class="text-4xl font-serif">Tags</h1>
        <For each={allTags}>
          {tag => (
            <button
              onClick={() => setSelectedTag(tag === selectedTag() ? null : tag)} 
              class={`block py-2 px-4 text-xl rounded-lg ${
                tag === selectedTag() ? "bg-forest-700 text-beige" : "bg-stone-700 text-white"
              } hover:bg-forest-500 transition`}
            >
              {tag}
            </button>
            )}
          </For>
      </div>
  );
}
