import { For } from "solid-js";

const links = [
        { name: "Personal Blog", url: "https://calebmatsick.com" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/calebmatsick" },
        { name: "X", url: "https://x.com/calebmatsick" },
        { name: "GitHub", url: "https://github.com/calebmatsick" },
];

export default function Links() {
        return (
                <div class="relative text-center text-gray-700 z-30 pt-20">
                        <h1 class="text-4xl font-serif text-beige">Connect with me</h1>
                        <div class="flex items-center justify-center">
                                <div class="max-w-md w-full bg-stone-800/50 rounded-2xl shadow-lg p-10">
                                        <h1 class="text-3xl font-serif mb-6 text-beige">Caleb Matsick</h1>
                                        <p class="text-beige mb-8">Welcome! Connect with me on my social media and websites below:</p>

                                        <div class="space-y-4">
                                                <For each={links}>
                                                        {(link) => (
                                                                <a
                                                                        href={link.url}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        class="block w-full px-4 py-2 bg-forest-700 text-beige font-medium rounded-lg shadow-md hover:bg-forest-800 transition"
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
