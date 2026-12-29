import { A, useLocation } from "@solidjs/router";
import { createSignal, For, Show } from "solid-js";
import { CloseIcon, MenuIcon } from "~/components/Icons";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/articles" },
  { label: "Links", href: "/links" },
  { label: "Contact", href: "/contact" },
];

const Nav = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = createSignal(false);

  const isActive = (href: string) => {
    const path = location.pathname;
    if (href === "/articles") {
      return path === "/articles" || path.startsWith("/blog");
    }
    if (href === "/") {
      return path === "/";
    }
    return path === href || path.startsWith(`${href}/`);
  };

  const linkClasses = (href: string) =>
    isActive(href)
      ? "bg-forest/65 text-beige-50 border border-beige/20 shadow-sm"
      : "text-beige/75 hover:text-beige hover:bg-stone-800/60 border border-transparent";

  return (
    <header class="sticky top-0 z-40 w-full pt-4 px-4 sm:px-6 lg:px-8">
      <div class="max-w-screen-lg mx-auto">
        <nav
          aria-label="Main navigation"
          class="bg-stone-950/75 backdrop-blur-md border border-beige/15 rounded-2xl shadow-xl px-5 py-3.5"
        >
          <div class="flex items-center justify-between gap-4">
            <A
              href="/"
              onClick={() => setMobileOpen(false)}
              class="inline-flex items-center gap-2.5 font-serif text-lg sm:text-xl font-medium text-beige hover:text-beige-50 transition-colors"
            >
              <span aria-hidden="true" class="text-xl leading-none">
                🦬
              </span>
              <span>Caleb Matsick</span>
            </A>

            <ul class="hidden md:flex items-center gap-1.5">
              <For each={navLinks}>
                {(item) => (
                  <li>
                    <A
                      href={item.href}
                      class={`px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${linkClasses(
                        item.href
                      )}`}
                    >
                      {item.label}
                    </A>
                  </li>
                )}
              </For>
            </ul>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen()}
              aria-label={mobileOpen() ? "Close navigation menu" : "Open navigation menu"}
              class="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-beige/85 hover:text-beige hover:bg-stone-800/60 border border-beige/10 transition-colors"
            >
              <Show when={mobileOpen()} fallback={<MenuIcon class="w-5 h-5" />}>
                <CloseIcon class="w-5 h-5" />
              </Show>
            </button>
          </div>

          <Show when={mobileOpen()}>
            <ul class="md:hidden mt-3 pt-3 border-t border-beige/10 flex flex-col gap-1.5">
              <For each={navLinks}>
                {(item) => (
                  <li>
                    <A
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      class={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${linkClasses(
                        item.href
                      )}`}
                    >
                      {item.label}
                    </A>
                  </li>
                )}
              </For>
            </ul>
          </Show>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
