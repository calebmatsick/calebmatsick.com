import { createMemo, For, Show } from "solid-js";
import { A, type RouteSectionProps } from "@solidjs/router";
import { Meta, Title } from "@solidjs/meta";
import { MDXProvider } from "solid-mdx";
import dayjs from "dayjs";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
} from "~/components/Icons";
import { markdownComponents, PostImage } from "~/components/Markdown";
import { posts, type Post } from "~/data/posts";

const Blog = (props: RouteSectionProps<unknown>) => {
  const currentSlug = createMemo(() => {
    const cleaned = props.location.pathname.replace(/\/+$/, "");
    return cleaned.split("/").pop() ?? "";
  });

  const meta = createMemo<Post | undefined>(() =>
    posts.find((p) => p.slug === currentSlug())
  );

  const index = createMemo(() => {
    const current = meta();
    return current ? posts.indexOf(current) : -1;
  });

  const prevMeta = createMemo(() => {
    const i = index();
    return i >= 0 && i < posts.length - 1 ? posts[i + 1] : undefined;
  });

  const nextMeta = createMemo(() => {
    const i = index();
    return i > 0 ? posts[i - 1] : undefined;
  });

  return (
    <div class="max-w-3xl mx-auto">
      <div class="mb-6">
        <A
          href="/articles"
          class="inline-flex items-center gap-2 text-sm font-medium text-beige/75 hover:text-beige transition-colors"
        >
          <ArrowLeftIcon class="w-4 h-4" />
          <span>Back to Blog</span>
        </A>
      </div>

      <Show
        when={meta()}
        fallback={
          <div class="surface-card rounded-2xl p-8 sm:p-12 text-center">
            <Title>Post Not Found - Caleb Matsick</Title>
            <p class="font-mono text-xs uppercase tracking-wider text-forest-300 mb-3">
              404
            </p>
            <h1 class="text-3xl font-serif font-medium text-beige mb-3">
              Post Not Found
            </h1>
            <p class="text-beige/75 mb-6">
              That article doesn&apos;t exist or may have been moved.
            </p>
            <A
              href="/articles"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest hover:bg-forest-500 text-beige-50 text-sm font-medium border border-beige/20 transition-colors"
            >
              <ArrowLeftIcon class="w-4 h-4" />
              <span>Browse all posts</span>
            </A>
          </div>
        }
      >
        {(post) => (
          <>
            <Title>{post().title} - Caleb Matsick</Title>
            <Meta name="og:title" content={post().title} />
            <Show when={post().description}>
              <Meta name="description" content={post().description!} />
              <Meta name="og:description" content={post().description!} />
            </Show>

            <article class="bg-stone-950/75 backdrop-blur-md border border-beige/15 rounded-2xl p-6 sm:p-10 md:p-12 shadow-2xl">
              <Show when={post().featuredImage}>
                <PostImage
                  class="mb-6"
                  src={post().featuredImage || ""}
                  alt={post().featuredImageDesc || post().title}
                />
              </Show>

              <header class="pb-6 mb-8 border-b border-beige/15">
                <h1 class="text-3xl sm:text-4xl font-serif font-semibold text-beige leading-tight mb-4">
                  {post().title}
                </h1>

                <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-beige/70">
                  <span class="inline-flex items-center gap-1.5">
                    <CalendarIcon class="w-3.5 h-3.5" />
                    <time datetime={post().date}>
                      {dayjs(post().date).format("MMMM D, YYYY")}
                    </time>
                  </span>

                  <Show when={post().readingTime}>
                    <span class="inline-flex items-center gap-1.5">
                      <ClockIcon class="w-3.5 h-3.5" />
                      <span>{post().readingTime} min read</span>
                    </span>
                  </Show>

                  <Show when={post().tags.length > 0}>
                    <div class="flex flex-wrap items-center gap-2">
                      <For each={post().tags}>
                        {(tag) => (
                          <A
                            href={`/articles?tag=${encodeURIComponent(tag)}`}
                            class="px-2.5 py-0.5 rounded-full bg-stone-900/90 text-beige/80 hover:text-beige hover:border-beige/30 border border-beige/15 transition-colors"
                          >
                            #{tag}
                          </A>
                        )}
                      </For>
                    </div>
                  </Show>
                </div>
              </header>

              <div class="text-base sm:text-[1.0625rem]">
                <MDXProvider components={markdownComponents}>
                  {props.children}
                </MDXProvider>
              </div>
            </article>

            {/* Previous / Next Post Navigation */}
            <Show when={prevMeta() || nextMeta()}>
              <nav
                aria-label="Post navigation"
                class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <Show when={prevMeta()} fallback={<div class="hidden sm:block" />}>
                  {(prev) => (
                    <A
                      href={`/blog/${prev().slug}`}
                      class="surface-card-interactive rounded-2xl p-5 flex flex-col justify-between group"
                    >
                      <span class="inline-flex items-center gap-1.5 font-mono text-xs text-beige/65 mb-2">
                        <ArrowLeftIcon class="w-3.5 h-3.5" />
                        <span>Previous</span>
                      </span>
                      <span class="font-serif text-lg text-beige group-hover:text-beige-50">
                        {prev().title}
                      </span>
                    </A>
                  )}
                </Show>

                <Show when={nextMeta()} fallback={<div class="hidden sm:block" />}>
                  {(next) => (
                    <A
                      href={`/blog/${next().slug}`}
                      class="surface-card-interactive rounded-2xl p-5 flex flex-col justify-between sm:text-right sm:items-end group"
                    >
                      <span class="inline-flex items-center gap-1.5 font-mono text-xs text-beige/65 mb-2">
                        <span>Next</span>
                        <ArrowRightIcon class="w-3.5 h-3.5" />
                      </span>
                      <span class="font-serif text-lg text-beige group-hover:text-beige-50">
                        {next().title}
                      </span>
                    </A>
                  )}
                </Show>
              </nav>
            </Show>
          </>
        )}
      </Show>
    </div>
  );
};

export default Blog;
