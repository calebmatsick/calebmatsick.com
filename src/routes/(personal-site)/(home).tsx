import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import dayjs from "dayjs";
import { For, Show } from "solid-js";
import {
  ArrowRightIcon,
  CalendarIcon,
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "~/components/Icons";
import ProjectCard from "~/components/ProjectCard";
import { posts } from "~/data/posts";
import { featuredProjects } from "~/data/projects";

const Home = () => {
  const recentPosts = () => posts.slice(0, 3);

  return (
    <div class="pb-6">
      <Title>Home - Caleb Matsick</Title>
      <Meta
        name="description"
        content="Caleb Matsick — Security Engineer & Developer. Writing about security, software engineering, and leadership."
      />

      {/* Hero */}
      <section class="py-8 sm:py-12 text-center max-w-2xl mx-auto">
        <h1 class="text-5xl sm:text-6xl md:text-7xl font-serif font-medium text-beige tracking-tight mb-5">
          Caleb Matsick
        </h1>

        <p class="text-base sm:text-lg text-beige/80 leading-relaxed mb-6">
          Building resilient systems, securing software, and writing notes on
          engineering, faith, and thoughtful leadership.
        </p>

        <div class="flex items-center justify-center gap-4 text-sm text-beige/70">
          <a
            href="https://github.com/calebmatsick"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="p-2 rounded-lg hover:text-beige hover:bg-stone-900/60 transition-colors"
          >
            <GitHubIcon class="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/calebmatsick"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="p-2 rounded-lg hover:text-beige hover:bg-stone-900/60 transition-colors"
          >
            <LinkedInIcon class="w-5 h-5" />
          </a>
          <a
            href="https://x.com/calebmatsick"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            class="p-2 rounded-lg hover:text-beige hover:bg-stone-900/60 transition-colors"
          >
            <XIcon class="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Recent Writing */}
      <Show when={recentPosts().length > 0}>
        <section class="mt-10 sm:mt-14">
          <div class="flex items-baseline justify-between gap-4 mb-6">
            <h2 class="text-2xl sm:text-3xl font-serif font-medium text-beige">
              Recent Writing
            </h2>
            <A
              href="/articles"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-beige/80 hover:text-beige transition-colors"
            >
              <span>View all</span>
              <ArrowRightIcon class="w-4 h-4" />
            </A>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <For each={recentPosts()}>
              {(post) => (
                <A
                  href={`/blog/${post.slug}`}
                  class="surface-card-interactive rounded-2xl p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div class="flex items-center gap-1.5 font-mono text-xs text-beige/65 mb-3">
                      <CalendarIcon class="w-3.5 h-3.5" />
                      <time datetime={post.date}>
                        {dayjs(post.date).format("MMM D, YYYY")}
                      </time>
                    </div>
                    <h3 class="text-xl font-serif font-medium text-beige group-hover:text-beige-50 leading-snug mb-4">
                      {post.title}
                    </h3>
                  </div>

                  <div class="flex flex-wrap gap-2 pt-2 border-t border-beige/10">
                    <For each={post.tags}>
                      {(tag) => (
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-mono bg-stone-900/80 text-beige/75 border border-beige/10">
                          #{tag}
                        </span>
                      )}
                    </For>
                  </div>
                </A>
              )}
            </For>
          </div>
        </section>
      </Show>

      {/* Projects */}
      <Show when={featuredProjects.length > 0}>
        <section class="mt-12 sm:mt-16">
          <div class="flex items-baseline justify-between gap-4 mb-6">
            <h2 class="text-2xl sm:text-3xl font-serif font-medium text-beige">
              Projects
            </h2>
            <A
              href="/links"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-beige/80 hover:text-beige transition-colors"
            >
              <span>All links</span>
              <ArrowRightIcon class="w-4 h-4" />
            </A>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <For each={featuredProjects}>
              {(project) => <ProjectCard project={project} />}
            </For>
          </div>
        </section>
      </Show>
    </div>
  );
};

export default Home;
