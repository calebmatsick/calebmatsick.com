import { Meta, Title } from "@solidjs/meta";
import { For } from "solid-js";
import {
  CloudIcon,
  CodeIcon,
  ShieldIcon,
  TerminalIcon,
} from "~/components/Icons";

const focusAreas = [
  {
    title: "Security Engineering",
    description:
      "Designing practical defenses, threat modeling, and helping engineering teams ship securely by default.",
    icon: ShieldIcon,
  },
  {
    title: "Full-Stack Development",
    description:
      "Building fast, maintainable web applications with TypeScript, SolidJS, and modern styling systems.",
    icon: CodeIcon,
  },
  {
    title: "Systems & Tooling",
    description:
      "Automating workflows, hardening developer infrastructure, and crafting reliable CLI and backend tools.",
    icon: TerminalIcon,
  },
  {
    title: "Cloud & Architecture",
    description:
      "Deploying resilient edge and cloud services with clean boundaries, observability, and minimal friction.",
    icon: CloudIcon,
  },
];

const About = () => {
  return (
    <div class="space-y-10">
      <Title>About - Caleb Matsick</Title>
      <Meta
        name="description"
        content="About Caleb Matsick — Security Engineer & Developer focused on resilient systems, full-stack software, and continuous learning."
      />

      {/* Profile Section */}
      <section class="surface-card rounded-2xl p-6 sm:p-10">
        <div class="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Image with depth effect */}
          <div class="relative group flex-shrink-0">
            <div class="absolute -inset-3 bg-gradient-to-tr from-forest/60 to-stone-800/60 blur-xl rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <img
              src="/images/profile.jpg"
              alt="Caleb Matsick"
              class="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover border-2 border-beige/25 shadow-2xl transform transition-transform duration-300 group-hover:rotate-2"
            />
          </div>

          {/* Text Content */}
          <div class="space-y-4 text-center lg:text-left">
            <div>
              <p class="font-mono text-xs sm:text-sm uppercase tracking-wider text-forest-300 mb-2">
                Security Engineer &amp; Developer
              </p>
              <h1 class="text-3xl sm:text-4xl font-serif font-medium text-beige">
                About Me
              </h1>
            </div>
            <p class="text-base sm:text-lg text-beige/85 leading-relaxed">
              I&apos;m a security engineer and software developer who enjoys
              building dependable systems and understanding how things work
              under the hood. Whether designing secure architectures or crafting
              clean web interfaces with TypeScript and SolidJS, I care about
              practical engineering that respects the people using it.
            </p>
            <p class="text-base sm:text-lg text-beige/80 leading-relaxed">
              When I&apos;m away from the keyboard, you&apos;ll usually find me
              outdoors exploring nature, experimenting with new recipes in the
              kitchen, or reading and writing about leadership, faith, and
              craft.
            </p>
          </div>
        </div>
      </section>

      {/* Focus Areas Grid */}
      <section>
        <h2 class="text-2xl sm:text-3xl font-serif font-medium text-beige mb-5">
          What I Work On
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <For each={focusAreas}>
            {(area) => {
              const Icon = area.icon;
              return (
                <div class="surface-card-interactive rounded-2xl p-6 flex flex-col gap-3">
                  <div class="w-10 h-10 rounded-xl bg-forest/40 border border-beige/15 text-beige flex items-center justify-center">
                    <Icon class="w-5 h-5" />
                  </div>
                  <h3 class="text-lg font-serif font-semibold text-beige">
                    {area.title}
                  </h3>
                  <p class="text-sm text-beige/75 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              );
            }}
          </For>
        </div>
      </section>
    </div>
  );
};

export default About;
