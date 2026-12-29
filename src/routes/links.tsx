import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { For, Show } from "solid-js";
import {
  ArrowRightIcon,
  GitHubIcon,
  HomeIcon,
  LinkedInIcon,
  XIcon,
} from "~/components/Icons";
import ProjectCard from "~/components/ProjectCard";
import { projects } from "~/data/projects";

const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/calebmatsick",
    icon: LinkedInIcon,
  },
  {
    name: "GitHub",
    url: "https://github.com/calebmatsick",
    icon: GitHubIcon,
  },
  {
    name: "X",
    url: "https://x.com/calebmatsick",
    icon: XIcon,
  },
];

const Links = () => {
  return (
    <div class="relative z-30 min-h-screen flex items-center justify-center px-4 py-12">
      <Title>Links - Caleb Matsick</Title>
      <Meta
        name="description"
        content="Links, projects, and media from Caleb Matsick — Security Engineer & Developer."
      />

      <div class="max-w-lg w-full bg-stone-950/65 backdrop-blur-md border border-beige/15 rounded-3xl shadow-2xl p-6 sm:p-10 text-center">
        <div class="flex flex-col items-center mb-7">
          <div class="relative group mb-4">
            <div class="absolute -inset-2.5 bg-gradient-to-tr from-forest/60 to-stone-800/60 blur-lg rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <img
              src="/images/profile.jpg"
              alt="Caleb Matsick"
              class="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-2 border-beige/25 shadow-xl transform transition-transform duration-300 group-hover:rotate-2"
            />
          </div>

          <h1 class="text-3xl font-serif font-medium text-beige mb-1.5">
            Caleb Matsick
          </h1>
          <p class="font-mono text-xs text-beige/75">
            Security Engineer &amp; Developer
          </p>
        </div>

        {/* Primary & Social Links */}
        <div class="space-y-2.5">
          <A
            href="/"
            class="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-forest/70 hover:bg-forest text-beige-50 font-medium border border-beige/20 shadow-md transition-all duration-200 hover:-translate-y-0.5"
          >
            <span class="inline-flex items-center gap-3">
              <HomeIcon class="w-4 h-4" />
              <span>Personal Website</span>
            </span>
            <ArrowRightIcon class="w-4 h-4" />
          </A>

          <div class="grid grid-cols-3 gap-2.5">
            <For each={socialLinks}>
              {(link) => {
                const Icon = link.icon;
                return (
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-stone-900/75 hover:bg-stone-800/85 text-beige text-sm font-medium border border-beige/15 hover:border-beige/30 shadow-md transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Icon class="w-4 h-4 shrink-0" />
                    <span>{link.name}</span>
                  </a>
                );
              }}
            </For>
          </div>
        </div>

        {/* Projects & Media */}
        <Show when={projects.length > 0}>
          <div class="mt-8 pt-6 border-t border-beige/15">
            <h2 class="font-mono text-xs uppercase tracking-widest text-beige/65 text-left mb-3.5">
              What I&apos;m Working On
            </h2>
            <div class="space-y-3">
              <For each={projects}>
                {(project) => <ProjectCard project={project} compact />}
              </For>
            </div>
          </div>
        </Show>
      </div>
    </div>
  );
};

export default Links;
