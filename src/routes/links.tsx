import { Title } from "@solidjs/meta";
import { For } from "solid-js";
import { A } from "@solidjs/router";

const links = [
        { name: "Personal Blog", url: "https://calebmatsick.com" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/calebmatsick" },
        { name: "X", url: "https://x.com/calebmatsick" },
        { name: "GitHub", url: "https://github.com/calebmatsick" },
];

const Links = () => {
        return (
                <div class="relative text-center text-gray-700 z-30 pt-10">
                        <Title>Links - Caleb Matsick's Site</Title>
                        <div class="flex flex-col items-center justify-center gap-6 mb-20">
                                <div class="relative flex-shrink-0">
                                        <div class="absolute -inset-2 bg-stone-800/50 blur-lg rounded-full" />
                                        <img
                                                src="/images/profile.jpg"
                                                alt="Profile Picture"
                                                class="relative w-48 h-48 rounded-full object-cover border-4 border-stone-800 
                       transform transition-transform duration-300 hover:rotate-3"
                                        />
                                </div>
                                <h1 class="text-4xl font-serif text-beige">Caleb Matsick</h1>
                                <div class="flex items-center justify-center">

                                        <div class="max-w-md w-full bg-stone-800/50 rounded-2xl shadow-lg p-10">
                                                <p class="text-beige mb-8">Security Engineer & Developer</p>
                                                <div class="space-y-4">
                                                        <For each={links}>
                                                                {(link) => (
                                                                        <A
                                                                                href={link.url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                class="block w-full px-4 py-2 bg-stone-800/40 text-beige font-medium rounded-lg shadow-md hover:bg-stone-800/70 hover:scale-105 transition"
                                                                        >
                                                                                {link.name}
                                                                        </A>
                                                                )}
                                                        </For>
                                                </div>
                                        </div>
                                </div>
                        </div>
                </div>
        );
};

export default Links;
