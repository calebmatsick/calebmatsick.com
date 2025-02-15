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
    <div class="flex flex-col md:flex-row gap-8 p-6 text-beige/80">
      {/* Blog Posts List */}
      <div class="w-full md:w-2/3">
        <header class="bg-forest-600 p-6 rounded-xl shadow-lg">
          <h1 class="text-4xl font-serif text-beige">Blog Posts</h1>
        </header>

        <div class="mt-6 space-y-4">
          <For each={filteredPosts()}>
            {post => (
              <A href={`/blog/${post.slug}`} class="block p-4 bg-stone-800/90 text-xl text-beige font-medium rounded-lg shadow-md transition-all
                 hover:bg-stone-700 hover:scale-105">
                {post.title}
              </A>
            )}
          </For>
        </div>
      </div>

      {/* Tags List */}
      <div class="w-full md:w-1/3">
        <h1 class="text-3xl font-serif text-beige mb-4">Tags</h1>
        <div class="flex flex-wrap gap-3">
          <For each={allTags}>
            {tag => (
              <button
                onClick={() => setSelectedTag(tag === selectedTag() ? null : tag)}
                class={`px-4 py-2 rounded-full font-medium transition-all shadow-md
                  ${
                    tag === selectedTag()
                      ? "bg-forest-700 text-beige border border-forest-500"
                      : "bg-stone-700 text-white border border-stone-600"
                  }
                  hover:bg-forest-500 hover:text-beige hover:scale-105`}
              >
                {tag}
              </button>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}

