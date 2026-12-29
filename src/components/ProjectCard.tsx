import { A } from "@solidjs/router";
import { type Component, For, Show } from "solid-js";
import { Dynamic } from "solid-js/web";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  GamepadIcon,
  SparklesIcon,
  VideoIcon,
  WrenchIcon,
} from "~/components/Icons";
import type {
  Project,
  ProjectCategory,
  ProjectStatus,
} from "~/data/projects";

const categoryIcon = (category: ProjectCategory) => {
  switch (category) {
    case "Game":
      return GamepadIcon;
    case "Video":
      return VideoIcon;
    case "Tool":
      return WrenchIcon;
    case "Project":
    default:
      return SparklesIcon;
  }
};

const statusBadgeStyle = (status: ProjectStatus): string => {
  switch (status) {
    case "Live":
      return "bg-forest/55 text-beige-50 border-forest-300/30";
    case "In Progress":
      return "bg-amber-950/60 text-amber-200/90 border-amber-400/25";
    case "Coming Soon":
      return "bg-stone-800/80 text-beige/80 border-beige/15";
    case "Archived":
    default:
      return "bg-stone-900/80 text-beige/55 border-beige/10";
  }
};

const statusDotStyle = (status: ProjectStatus): string | null => {
  switch (status) {
    case "Live":
      return "bg-forest-300";
    case "In Progress":
      return "bg-amber-300";
    default:
      return null;
  }
};

const ProjectCard: Component<{ project: Project; compact?: boolean }> = (
  props
) => {
  const Icon = () => categoryIcon(props.project.category);
  const dotClass = () => statusDotStyle(props.project.status);
  const hasFooter = () =>
    (props.project.tags && props.project.tags.length > 0) ||
    props.project.links.length > 0;

  return (
    <div
      class={
        props.compact
          ? "rounded-2xl bg-stone-900/75 border border-beige/15 hover:border-beige/30 hover:bg-stone-900/90 p-4 sm:p-5 text-left transition-all duration-200 flex flex-col justify-between gap-3"
          : "surface-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-4"
      }
    >
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="inline-flex items-center gap-1.5 font-mono text-xs text-beige/70">
            <Dynamic component={Icon()} class="w-4 h-4 text-forest-300" />
            <span>{props.project.category}</span>
          </span>

          <span
            class={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[11px] border ${statusBadgeStyle(
              props.project.status
            )}`}
          >
            <Show when={dotClass()}>
              {(dot) => (
                <span
                  class={`w-1.5 h-1.5 rounded-full ${dot()}`}
                  aria-hidden="true"
                />
              )}
            </Show>
            <span>{props.project.status}</span>
          </span>
        </div>

        <h3
          class={`font-serif font-medium text-beige mb-1.5 ${
            props.compact ? "text-lg" : "text-xl"
          }`}
        >
          {props.project.title}
        </h3>

        <p class="text-sm text-beige/80 leading-relaxed">
          {props.project.description}
        </p>
      </div>

      <Show when={hasFooter()}>
        <div class="pt-3 border-t border-beige/10 flex flex-wrap items-center justify-between gap-2.5">
          <Show when={props.project.tags && props.project.tags.length > 0}>
            <div class="flex flex-wrap gap-1.5">
              <For each={props.project.tags}>
                {(tag) => (
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-mono bg-stone-900/80 text-beige/75 border border-beige/10">
                    #{tag}
                  </span>
                )}
              </For>
            </div>
          </Show>

          <Show when={props.project.links.length > 0}>
            <div class="flex flex-wrap items-center gap-2 ml-auto">
              <For each={props.project.links}>
                {(link) => (
                  <Show
                    when={link.internal}
                    fallback={
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-forest/70 hover:bg-forest text-beige-50 border border-beige/20 transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLinkIcon class="w-3 h-3" />
                      </a>
                    }
                  >
                    <A
                      href={link.url}
                      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-forest/70 hover:bg-forest text-beige-50 border border-beige/20 transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRightIcon class="w-3 h-3" />
                    </A>
                  </Show>
                )}
              </For>
            </div>
          </Show>
        </div>
      </Show>
    </div>
  );
};

export default ProjectCard;
