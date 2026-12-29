import { A } from "@solidjs/router";
import { GitHubIcon, LinkedInIcon, XIcon } from "~/components/Icons";

const Footer = () => {
  return (
    <footer class="w-full max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12 border-t border-beige/15">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-beige/70">
        <p class="text-center sm:text-left">
          &copy; {new Date().getFullYear()} Caleb Matsick. All rights reserved.
        </p>

        <div class="flex items-center gap-5">
          <A
            href="/links"
            class="hover:text-beige transition-colors underline underline-offset-4 decoration-beige/25 hover:decoration-beige"
          >
            Links
          </A>
          <div class="flex items-center gap-3.5">
            <a
              href="https://github.com/calebmatsick"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="text-beige/70 hover:text-beige transition-colors"
            >
              <GitHubIcon class="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/calebmatsick"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              class="text-beige/70 hover:text-beige transition-colors"
            >
              <LinkedInIcon class="w-4 h-4" />
            </a>
            <a
              href="https://x.com/calebmatsick"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              class="text-beige/70 hover:text-beige transition-colors"
            >
              <XIcon class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
