import { useLocation } from "@solidjs/router";
import { A } from "@solidjs/router";

export default function Nav() {
  const location = useLocation();
  const active = (path: string) =>
    path == location.pathname ? "border-beige" : "border-transparent hover:border-beige";
  return (
    <div class="p-4 z-20 group/nav 
                backdrop-blur-sm hover:backdrop-blur-md transition-all duration-300">
      {/* Background container for blur and gradient */}
      <div class="bg-stone-900/30 rounded-xl 
                  group-hover/nav:bg-stone-900/40 transition-all duration-300">
        {/* Navigation content with gradient */}
        <nav class="bg-gradient-to-bl from-stone-800 via-stone-900/80 to-black/90 
                    p-6 rounded-xl border-4 border-stone-800/75
                    hover:from-stone-800/90 hover:via-stone-900/90 hover:to-black/80 
                    transition-all duration-300">
          {/* Your navigation links here */}
          <div class="flex justify-between items-center">
            <span class="text-beige text-xl font-serif">Planning Nobility</span>
            <ul class="flex space-x-6 items-center">
              <li>
                <A
                  href="/"
                  class={`px-4 py-2 border-b-2 ${
                    active("/")
                  } text-beige/90 hover:text-beige transition-all duration-300`}
                >
                  Home
                </A>
              </li>
              <li>
                <A
                  href="/about"
                  class={`px-4 py-2 border-b-2 ${
                    active("/about")
                  } text-beige/90 hover:text-beige transition-all duration-300`}
                >
                  About
                </A>
              </li>
              <li>
                <A
                  href="/articles"
                  class={`px-4 py-2 border-b-2 ${
                    active("/articles")
                  } text-beige/90 hover:text-beige transition-all duration-300`}
                >
                  Blog
                </A>
              </li>

              <li>
                <A
                  href="/links"
                  class={`px-4 py-2 border-b-2 ${
                    active("/links")
                  } text-beige/90 hover:text-beige transition-all duration-300`}
                >
                  Links
                </A>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}


