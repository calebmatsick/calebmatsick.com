import { Meta, Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { createSignal, For, onMount, Show } from "solid-js";
import { ArrowRightIcon, CheckIcon, MailIcon } from "~/components/Icons";

const topics = ["General", "Security", "Projects", "Other"] as const;
type Topic = (typeof topics)[number];
type FormStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-xl bg-stone-900/80 border border-beige/15 px-4 py-2.5 text-sm text-beige placeholder:text-beige/40 focus:outline-none focus:border-forest-300 focus:ring-1 focus:ring-forest-300 transition-colors";

const Contact = () => {
  const [name, setName] = createSignal("");
  const [email, setEmail] = createSignal("");
  const [topic, setTopic] = createSignal<Topic>("General");
  const [message, setMessage] = createSignal("");
  const [website, setWebsite] = createSignal("");
  const [startedAt, setStartedAt] = createSignal<number | undefined>(undefined);
  const [status, setStatus] = createSignal<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = createSignal("");

  onMount(() => {
    setStartedAt(Date.now());
  });

  const resetForm = () => {
    setName("");
    setEmail("");
    setTopic("General");
    setMessage("");
    setWebsite("");
    setStartedAt(Date.now());
    setStatus("idle");
    setErrorMessage("");
  };

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (status() === "submitting") return;

    const trimmedName = name().trim();
    const trimmedEmail = email().trim();
    const trimmedMessage = message().trim();

    if (trimmedName.length < 1 || trimmedName.length > 100) {
      setStatus("error");
      setErrorMessage("Please enter your name (100 characters or fewer).");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 254) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 5000) {
      setStatus("error");
      setErrorMessage(
        "Please write a message between 10 and 5,000 characters."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic: topic(),
          message: trimmedMessage,
          website: website(),
          startedAt: startedAt(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          payload.error ||
            "Unable to send your message right now. Please try again shortly."
        );
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending your message. Please try again shortly."
      );
    }
  };

  return (
    <div class="max-w-xl mx-auto space-y-8">
      <Title>Contact - Caleb Matsick</Title>
      <Meta
        name="description"
        content="Send a message directly to Caleb Matsick."
      />

      <div class="text-center space-y-3">
        <h1 class="text-4xl sm:text-5xl font-serif font-medium text-beige">
          Contact
        </h1>
        <p class="text-base sm:text-lg text-beige/80 leading-relaxed">
          Have a question, want to talk security or software, or have feedback
          on something I&apos;m building? Send a message straight to my inbox.
        </p>
      </div>

      <div class="surface-card rounded-2xl p-6 sm:p-8">
        <Show
          when={status() === "success"}
          fallback={
            <form onSubmit={handleSubmit} novalidate class="space-y-5">
              {/* Honeypot field for bots */}
              <div class="hidden" aria-hidden="true">
                <label for="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabindex={-1}
                  autocomplete="off"
                  value={website()}
                  onInput={(e) => setWebsite(e.currentTarget.value)}
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label
                    for="contact-name"
                    class="block text-sm font-medium text-beige/90"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxlength={100}
                    autocomplete="name"
                    placeholder="Jane Doe"
                    value={name()}
                    onInput={(e) => setName(e.currentTarget.value)}
                    class={inputClass}
                  />
                </div>

                <div class="space-y-1.5">
                  <label
                    for="contact-email"
                    class="block text-sm font-medium text-beige/90"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxlength={254}
                    autocomplete="email"
                    placeholder="jane@example.com"
                    value={email()}
                    onInput={(e) => setEmail(e.currentTarget.value)}
                    class={inputClass}
                  />
                </div>
              </div>

              <div class="space-y-2">
                <span class="block text-sm font-medium text-beige/90">
                  Topic
                </span>
                <div class="flex flex-wrap gap-2" role="group" aria-label="Topic">
                  <For each={topics}>
                    {(item) => (
                      <button
                        type="button"
                        onClick={() => setTopic(item)}
                        aria-pressed={topic() === item}
                        class={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                          topic() === item
                            ? "bg-forest text-beige-50 border-beige/30 shadow-sm"
                            : "bg-stone-900/70 text-beige/80 border-beige/10 hover:bg-stone-800/80 hover:text-beige"
                        }`}
                      >
                        {item}
                      </button>
                    )}
                  </For>
                </div>
              </div>

              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <label
                    for="contact-message"
                    class="block text-sm font-medium text-beige/90"
                  >
                    Message
                  </label>
                  <span class="font-mono text-xs text-beige/55">
                    {message().length} / 5000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxlength={5000}
                  placeholder="Write your message here..."
                  value={message()}
                  onInput={(e) => setMessage(e.currentTarget.value)}
                  class={`${inputClass} resize-y min-h-[130px]`}
                />
              </div>

              <Show when={status() === "error" && errorMessage()}>
                <div
                  role="alert"
                  class="bg-red-950/50 border border-red-400/30 text-red-200 rounded-xl px-4 py-3 text-sm"
                >
                  {errorMessage()}
                </div>
              </Show>

              <button
                type="submit"
                disabled={status() === "submitting"}
                class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-forest hover:bg-forest-500 disabled:opacity-60 disabled:cursor-not-allowed text-beige-50 font-medium border border-beige/20 shadow-lg transition-all duration-200"
              >
                <MailIcon class="w-4 h-4" />
                <span>
                  {status() === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>
          }
        >
          <div class="py-6 text-center space-y-4">
            <div class="w-12 h-12 rounded-2xl bg-forest/55 border border-forest-300/30 text-beige-50 flex items-center justify-center mx-auto">
              <CheckIcon class="w-6 h-6" />
            </div>
            <h2 class="text-2xl font-serif font-medium text-beige">
              Message Sent
            </h2>
            <p class="text-sm text-beige/80 max-w-md mx-auto leading-relaxed">
              Thanks for reaching out! Your message has been delivered to my
              inbox and I&apos;ll get back to you when I can.
            </p>
            <div class="pt-2">
              <button
                type="button"
                onClick={resetForm}
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900/75 hover:bg-stone-800/85 text-beige text-sm font-medium border border-beige/15 hover:border-beige/30 transition-colors"
              >
                <span>Send another message</span>
                <ArrowRightIcon class="w-4 h-4" />
              </button>
            </div>
          </div>
        </Show>
      </div>

      <p class="text-center text-sm text-beige/65">
        Looking for my social profiles or projects like Chartle? Visit the{" "}
        <A
          href="/links"
          class="text-beige underline decoration-forest-400 underline-offset-4 hover:decoration-beige transition-colors"
        >
          Links
        </A>{" "}
        page.
      </p>
    </div>
  );
};

export default Contact;
