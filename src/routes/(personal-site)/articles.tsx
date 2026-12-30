import { A, useSearchParams } from "@solidjs/router";
import { Meta, Title } from "@solidjs/meta";
import dayjs from "dayjs";
import { createMemo, For, Show } from "solid-js";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  TagIcon,
} from "~/components/Icons";
import { posts } from "~/data/posts";

const Articles = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedTag = createMemo(() => {
    const raw = searchParams.tag;
    return typeof raw === "string" && raw.trim() ? raw.trim() : null;
  });

  const tagCounts = createMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  });

  const filteredPosts = createMemo(() => {
    const tag = selectedTag();
    return tag ? posts.filter((post) => post.tags.includes(tag)) : posts;
  });

  const selectTag = (tag: string | null) => {
    setSearchParams(
      { tag: tag && tag !== selectedTag() ? tag : undefined },
      { replace: true }
    );
  };

  return (
    <div class="space-y-8">
      <Title>Blog - Caleb Matsick</Title>
      <Meta
        name="description"
        content="Articles and notes by Caleb Matsick on security engineering, software development, and leadership."
      />

      {/* Page Header */}
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-beige/15 pb-6">
        <div>
          <h1 class="text-4xl sm:text-5xl font-serif font-medium text-beige mb-2">
            Blog
          </h1>
          <p class="text-beige/75">
            Notes on engineering, security, leadership, and everything in
            between.
          </p>
        </div>
        <Show when={posts.length > 0}>
          <p class="font-mono text-xs text-beige/65 shrink-0">
            {filteredPosts().length}{" "}
            {filteredPosts().length === 1 ? "post" : "posts"}
            <Show when={selectedTag()}>
              <span> in #{selectedTag()}</span>
            </Show>
          </p>
        </Show>
      </div>

      <Show
        when={posts.length > 0}
        fallback={
          <div class="surface-card rounded-2xl p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <h2 class="text-2xl font-serif font-medium text-beige mb-2">
              No posts yet
            </h2>
            <p class="text-beige/75 leading-relaxed">
              New writing is on the way. Check back soon.
            </p>
          </div>
        }
      >
        <div class="flex flex-col md:flex-row gap-8 items-start">
        {/* Tags Sidebar */}
        <aside class="w-full md:w-1/3 md:sticky md:top-28 self-start surface-card rounded-2xl p-6">
          <div class="flex items-center gap-2 text-beige mb-4">
            <TagIcon class="w-4 h-4 text-forest-300" />
            <h2 class="text-lg font-serif font-medium">Filter by Tag</h2>
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => selectTag(null)}
              class={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                selectedTag() === null
                  ? "bg-forest text-beige-50 border-beige/30 shadow-sm"
                  : "bg-stone-900/70 text-beige/80 border-beige/10 hover:bg-stone-800/80 hover:text-beige"
              }`}
            >
              All ({posts.length})
            </button>

            <For each={tagCounts()}>
              {([tag, count]) => (
                <button
                  type="button"
                  onClick={() => selectTag(tag)}
                  class={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                    selectedTag() === tag
                      ? "bg-forest text-beige-50 border-beige/30 shadow-sm"
                      : "bg-stone-900/70 text-beige/80 border-beige/10 hover:bg-stone-800/80 hover:text-beige"
                  }`}
                >
                  #{tag} ({count})
                </button>
              )}
            </For>
          </div>
        </aside>

        {/* Blog Posts List */}
        <div class="w-full md:w-2/3 space-y-4">
          <Show
            when={filteredPosts().length > 0}
            fallback={
              <div class="surface-card rounded-2xl p-8 text-center">
                <p class="text-beige/80 mb-4">
                  No posts found for tag{" "}
                  <span class="font-mono text-beige">#{selectedTag()}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => selectTag(null)}
                  class="px-4 py-2 rounded-xl bg-forest hover:bg-forest-500 text-beige-50 text-sm font-medium border border-beige/20 transition-colors"
                >
                  Clear filter
                </button>
              </div>
            }
          >
            <For each={filteredPosts()}>
              {(post) => (
                <A
                  href={`/blog/${post.slug}`}
                  class="surface-card-interactive rounded-2xl p-6 block group"
                >
                  <div class="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-beige/65 mb-2.5">
                    <span class="inline-flex items-center gap-1.5">
                      <CalendarIcon class="w-3.5 h-3.5" />
                      <time datetime={post.date}>
                        {dayjs(post.date).format("MMMM D, YYYY")}
                      </time>
                    </span>
                    <Show when={post.readingTime}>
                      <span class="inline-flex items-center gap-1.5">
                        <ClockIcon class="w-3.5 h-3.5" />
                        <span>{post.readingTime} min read</span>
                      </span>
                    </Show>
                  </div>

                  <h2 class="text-2xl font-serif font-medium text-beige group-hover:text-beige-50 transition-colors">
                    {post.title}
                  </h2>

                  <Show when={post.description}>
                    <p class="mt-2 text-sm text-beige/75 leading-relaxed">
                      {post.description}
                    </p>
                  </Show>

                  <div class="mt-4 pt-3 border-t border-beige/10 flex flex-wrap items-center justify-between gap-3">
                    <div class="flex flex-wrap gap-2">
                      <For each={post.tags}>
                        {(tag) => (
                          <span class="px-2.5 py-0.5 rounded-full text-xs font-mono bg-stone-900/80 text-beige/75 border border-beige/10">
                            #{tag}
                          </span>
                        )}
                      </For>
                    </div>
                    <span class="inline-flex items-center gap-1 text-xs font-medium text-beige/70 group-hover:text-beige transition-colors">
                      <span>Read article</span>
                      <ArrowRightIcon class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </A>
              )}
            </For>
          </Show>
        </div>
        </div>
      </Show>
    </div>
  );
};

export default Articles;
