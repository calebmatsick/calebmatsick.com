import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { ArrowLeftIcon } from "~/components/Icons";

const NotFound = () => {
  return (
    <main class="relative z-30 min-h-screen flex items-center justify-center px-4">
      <Title>404 - Page Not Found</Title>

      <div class="surface-card rounded-2xl p-8 sm:p-12 max-w-lg w-full text-center">
        <p class="font-mono text-xs uppercase tracking-widest text-forest-300 mb-3">
          404
        </p>
        <h1 class="text-4xl sm:text-5xl font-serif font-medium text-beige mb-4">
          Page Not Found
        </h1>
        <p class="text-beige/80 leading-relaxed mb-8">
          Looks like you wandered off the trail. The page you&apos;re looking
          for doesn&apos;t exist or has moved.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <A
            href="/"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest hover:bg-forest-500 text-beige-50 font-medium border border-beige/20 shadow-md transition-all duration-200"
          >
            <ArrowLeftIcon class="w-4 h-4" />
            <span>Back Home</span>
          </A>
          <A
            href="/articles"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900/75 hover:bg-stone-800/85 text-beige font-medium border border-beige/15 hover:border-beige/30 transition-all duration-200"
          >
            <span>Browse Blog</span>
          </A>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
