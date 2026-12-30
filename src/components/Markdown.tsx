import {
  children as resolveChildren,
  type Component,
  createMemo,
  type ParentComponent,
  type JSXElement,
  createSignal,
  Show,
} from "solid-js";
import { CheckIcon, CopyIcon } from "~/components/Icons";

const P: ParentComponent = (props) => (
  <p class="my-4 leading-relaxed text-beige/90">{props.children}</p>
);

const Ol: ParentComponent = (props) => (
  <ol class="list-decimal ml-6 my-4 space-y-2 text-beige/90 marker:text-forest-400">
    {props.children}
  </ol>
);

const Ul: ParentComponent = (props) => (
  <ul class="list-disc ml-6 my-4 space-y-2 text-beige/90 marker:text-forest-400">
    {props.children}
  </ul>
);

const Li: ParentComponent = (props) => (
  <li class="leading-relaxed pl-1">{props.children}</li>
);

export const Blockquote: ParentComponent = (props) => (
  <blockquote class="my-6 border-l-2 border-forest-400 bg-stone-900/60 px-5 py-3.5 rounded-r-xl text-beige/85 italic [&>p]:my-1">
    {props.children}
  </blockquote>
);

const Code: ParentComponent = (props) => (
  <code class="font-mono text-[0.875em] bg-stone-900/90 border border-beige/15 text-beige-100 px-1.5 py-0.5 rounded">
    {props.children}
  </code>
);

const Pre: ParentComponent<{ lang?: string; lines?: string; file?: string }> = (
  props
) => {
  const [copied, setCopied] = createSignal(false);
  let ref!: HTMLPreElement;

  const onCopy = () => {
    setCopied(true);
    navigator.clipboard.writeText(ref.innerText);
    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <div class="my-6 rounded-xl overflow-hidden border border-beige/15 bg-stone-950/90 shadow-lg">
      <div class="bg-stone-900/90 border-b border-beige/10 text-beige/75 flex items-center justify-between px-4 py-2 text-xs font-mono">
        <Show
          when={props.file || props.lang}
          fallback={<span aria-hidden="true">code</span>}
        >
          <span>{props.file || props.lang}</span>
        </Show>
        <button
          type="button"
          onClick={onCopy}
          class="inline-flex items-center gap-1.5 text-beige/75 hover:text-beige transition-colors"
        >
          <Show
            when={copied()}
            fallback={
              <>
                <CopyIcon class="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            }
          >
            <CheckIcon class="w-3.5 h-3.5 text-forest-300" />
            <span class="text-forest-300">Copied</span>
          </Show>
        </button>
      </div>
      <pre
        ref={ref}
        class={`p-4 overflow-x-auto font-mono text-sm leading-relaxed text-beige-100 [&_code]:bg-transparent [&_code]:border-0 [&_code]:p-0 [&_code]:text-inherit ${
          props.lang ? `language-${props.lang}` : ""
        }`}
        data-line={props.lines}
      >
        {props.children}
      </pre>
    </div>
  );
};

const stripHtmlTags = (input: string): string => {
  let result = "";
  let depth = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "<") {
      depth++;
    } else if (ch === ">") {
      if (depth > 0) depth--;
    } else if (depth === 0) {
      result += ch;
    }
  }
  return result;
};

const extractText = (node: unknown): string => {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (typeof node === "function") {
    return extractText((node as () => unknown)());
  }
  if (node && typeof node === "object") {
    if ("textContent" in node) {
      return String((node as { textContent: string | null }).textContent ?? "");
    }
    if ("t" in node && typeof (node as { t: unknown }).t === "string") {
      return stripHtmlTags((node as { t: string }).t);
    }
  }
  return "";
};

const headingLink = (children: JSXElement): string => {
  return extractText(children)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
};

const HeadlineLink: Component<{ link: string; class: string }> = (props) => {
  return (
    <a
      href={props.link}
      aria-label="Link to section"
      class="opacity-0 group-hover:opacity-75 hover:!opacity-100 transition-opacity text-beige/70 hover:text-beige"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        class={props.class}
        fill="none"
      >
        <title>link</title>
        <path
          d="M9.52051 14.4359L14.4335 9.52283"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <path
          d="M12.5685 15.1086C13.3082 16.249 13.1108 17.418 12.2563 18.2725L9.26109 21.2678C8.28269 22.2462 6.69638 22.2462 5.71798 21.2678L2.73185 18.2816C1.75345 17.3032 1.75345 15.7169 2.73185 14.7385L5.72706 11.7433C6.429 11.0413 7.76312 10.636 8.90958 11.4662M15.1083 12.5688C16.2487 13.3085 17.4177 13.1111 18.2722 12.2566L21.2674 9.26138C22.2458 8.28297 22.2458 6.69666 21.2674 5.71825L18.2813 2.7321C17.3029 1.75369 15.7166 1.75369 14.7382 2.7321L11.743 5.72733C11.041 6.42927 10.6357 7.7634 11.4659 8.90986"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </a>
  );
};

const H2: ParentComponent = (props) => {
  const resolved = resolveChildren(() => props.children);
  const id = createMemo(() => headingLink(resolved()));
  return (
    <h2
      id={id()}
      class="group font-serif text-2xl sm:text-3xl font-semibold text-beige mt-10 mb-4 flex items-center gap-2.5 scroll-mt-28"
    >
      <span>{resolved()}</span>
      <HeadlineLink class="w-4 h-4 shrink-0" link={`#${id()}`} />
    </h2>
  );
};

const H3: ParentComponent = (props) => {
  const resolved = resolveChildren(() => props.children);
  const id = createMemo(() => headingLink(resolved()));
  return (
    <h3
      id={id()}
      class="group font-serif text-xl sm:text-2xl font-semibold text-beige mt-8 mb-3 flex items-center gap-2 scroll-mt-28"
    >
      <span>{resolved()}</span>
      <HeadlineLink class="w-3.5 h-3.5 shrink-0" link={`#${id()}`} />
    </h3>
  );
};

const H4: ParentComponent = (props) => {
  const resolved = resolveChildren(() => props.children);
  const id = createMemo(() => headingLink(resolved()));
  return (
    <h4
      id={id()}
      class="group font-serif text-lg font-semibold text-beige mt-6 mb-2 flex items-center gap-2 scroll-mt-28"
    >
      <span>{resolved()}</span>
      <HeadlineLink class="w-3.5 h-3.5 shrink-0" link={`#${id()}`} />
    </h4>
  );
};

const A: ParentComponent<{ href: string }> = (props) => {
  const isLocal = createMemo(() =>
    ["/", "./", "#"].some((s) => props.href?.startsWith(s))
  );

  return (
    <a
      href={props.href}
      target={isLocal() ? undefined : "_blank"}
      rel={isLocal() ? undefined : "noopener noreferrer"}
      class="text-beige underline decoration-forest-400 underline-offset-4 hover:decoration-beige transition-colors"
    >
      {props.children}
    </a>
  );
};

const Hr: Component = () => <hr class="my-8 border-beige/15" />;

const Strong: ParentComponent = (props) => (
  <strong class="font-semibold text-beige-50">{props.children}</strong>
);

export const PostImage: Component<{
  src: string;
  alt: string;
  attr?: JSXElement;
  class?: string;
}> = (props) => {
  return (
    <figure class="my-6">
      <img
        src={props.src}
        alt={props.alt}
        class={`w-full rounded-xl border border-beige/15 shadow-lg ${props.class || ""}`}
      />
      <Show when={props.attr}>
        <figcaption class="mt-2 text-center text-sm text-beige/65">
          {props.attr}
        </figcaption>
      </Show>
    </figure>
  );
};

export const Aside: ParentComponent = (props) => (
  <aside class="my-6 border-l-2 border-beige/40 bg-forest/25 px-5 py-4 rounded-r-xl text-beige/90">
    <div class="uppercase font-mono text-xs tracking-wider text-beige/70 font-medium mb-1 select-none">
      Aside
    </div>
    <div class="[&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
      {props.children}
    </div>
  </aside>
);

export const markdownComponents = {
  a: A,
  p: P,
  li: Li,
  ol: Ol,
  ul: Ul,
  blockquote: Blockquote,
  code: Code,
  pre: Pre,
  hr: Hr,
  strong: Strong,
  h2: H2,
  h3: H3,
  h4: H4,
};
