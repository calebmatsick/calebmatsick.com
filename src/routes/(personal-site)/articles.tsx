import { A, useSearchParams, useNavigate } from "@solidjs/router";
import { createSignal, createEffect, For, onMount } from "solid-js";
import { Title } from "@solidjs/meta";
import posts from "~/data/posts.json";

export default function Articles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedTag, setSelectedTag] = createSignal(null);
  const navigate = useNavigate();

  const allTags = [... new Set(posts.flatMap(post => post.tags))]

  const filteredPosts = () => selectedTag() ? posts.filter(post => post.tags.includes(selectedTag())) : posts;

  onMount(() => {
    setSelectedTag(searchParams.tag || null);
  });

  createEffect(() => {
    if (selectedTag()) {
      setSearchParams({ tag: selectedTag() }, { replace: true });
    } else {
      navigate("/articles", { replace: true });
    }
  });

  return (
    <div class="flex flex-col md:flex-row gap-8 p-6 text-beige/80">
      <Title>Articles - Caleb Matsick's Site</Title>
      {/* Tags List */}
      <div class="w-full md:w-1/3">
        <h1 class="text-3xl font-serif text-beige mb-4">Tags</h1>
        <div class="flex flex-wrap gap-3">
          <For each={allTags}>
            {tag => (
              <button
                onClick={() => setSelectedTag(tag === selectedTag() ? null : tag)}
                class={`px-4 py-2 rounded-full font-medium transition-all shadow-md
                  ${tag === selectedTag()
                    ? "bg-forest-700 text-beige border border-beige-900"
                    : "bg-stone-800/50 text-beige"
                  }
                  hover:bg-forest-500 hover:text-beige hover:scale-105 hover:bg-stone-800/70 hover:border-none`}
              >
                {tag}
              </button>
            )}
          </For>
        </div>
      </div>
      {/* Blog Posts List */}
      <div class="w-full md:w-2/3">
        <h1 class="text-4xl font-serif text-beige">Blog Posts</h1>
        <div class="mt-6 space-y-4">
          <For each={filteredPosts()}>
            {post => (
              <A href={`/blog/${post.slug}`} class="block p-4 bg-stone-800/50 text-xl text-beige font-serif rounded-lg shadow-md transition-all
                 hover:bg-stone-800/70 hover:scale-105">

                {/*hover:bg-stone-800/50 transition-all duration-300 hover:-translate-y-1">*/}
                {/* <div class="p-6 bg-stone-800/50 backdrop-blur-sm rounded-xl border border-stone-900/50 */}
                {post.title}
              </A>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}

