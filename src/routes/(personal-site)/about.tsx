import { Meta, Title } from "@solidjs/meta";

const About = () => {
  return (
    <div class="max-w-3xl mx-auto">
      <Title>About - Caleb Matsick</Title>
      <Meta
        name="description"
        content="About Caleb Matsick — focused on security engineering, resilient systems, full-stack software, and continuous learning."
      />

      <section class="surface-card rounded-2xl p-6 sm:p-10">
        <div class="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
          {/* Image with depth effect */}
          <div class="relative group flex-shrink-0">
            <div class="absolute -inset-3 bg-gradient-to-tr from-forest/60 to-stone-800/60 blur-xl rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <img
              src="/images/profile.jpg"
              alt="Caleb Matsick"
              class="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover border-2 border-beige/25 shadow-2xl transform transition-transform duration-300 group-hover:rotate-2"
            />
          </div>

          {/* Text Content */}
          <div class="space-y-4 text-center md:text-left">
            <h1 class="text-3xl sm:text-4xl font-serif font-medium text-beige">
              About Me
            </h1>

            <p class="text-base sm:text-lg text-beige/85 leading-relaxed">
              I&apos;m a security engineer and software developer focused on
              designing practical defenses, threat modeling, and helping teams
              ship securely by default.
            </p>

            <p class="text-base sm:text-lg text-beige/80 leading-relaxed">
              On the engineering side, I build fast, maintainable web
              applications with TypeScript and SolidJS, automate developer
              tooling and infrastructure, and deploy resilient edge and cloud
              services with clean boundaries and minimal friction.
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
    </div>
  );
};

export default About;
