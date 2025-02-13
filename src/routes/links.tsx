import { For } from "solid-js";

const links = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/yourprofile" },
  { name: "Twitter", url: "https://twitter.com/yourprofile" },
  { name: "Instagram", url: "https://www.instagram.com/yourprofile" },
  { name: "GitHub", url: "https://github.com/yourprofile" },
  { name: "Personal Blog", url: "https://yourblog.com" },
];

export default function Links() {
  return (
      <div class="relative text-center text-gray-700 z-30 pt-20">
        <h1 class="text-4xl font-serif text-beige/80">Connect with me</h1>
          <div class="flex items-center justify-center">
            <div class="max-w-md w-full bg-stone-100/90 rounded-2xl shadow-lg p-8 border border-stone-300">
              <h1 class="text-3xl font-bold mb-6 text-stone-800">Caleb Matsick</h1>
              <p class="text-stone-700 mb-8">Welcome! Connect with me on my social media and websites below:</p>

              <div class="space-y-4">
                <For each={links}>
                  {(link) => (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="block w-full px-4 py-2 bg-forest-700 text-beige-50 font-medium rounded-lg shadow-md hover:bg-forest-800 transition"
                    >
                      {link.name}
                    </a>
                  )}
                </For>
              </div>
            </div>
          </div>
     </div>
  );
}
