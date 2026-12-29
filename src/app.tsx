import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense, type ParentComponent } from "solid-js";
import { MetaProvider, Link } from "@solidjs/meta";
import "./app.css";

const emojiSvg = (emoji: string): string => {
  return (
    `data:image/svg+xml;utf8,` +
    `<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${emoji}</text></svg>`
  );
};

const Layout: ParentComponent = (props) => {
  return (
    <MetaProvider>
      <Link rel="icon" href={emojiSvg("🦬")} />
      <div
        class="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-45 z-0 pointer-events-none"
        style={{
          "background-image":
            "url('https://images.unsplash.com/photo-1506368387824-6cf9848c1638?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div class="fixed inset-0 bg-gradient-to-t from-forest/90 via-stone-950/45 to-stone-950/75 z-10 pointer-events-none" />
      <Suspense>{props.children}</Suspense>
    </MetaProvider>
  );
};

const App = () => {
  return (
    <Router root={Layout}>
      <FileRoutes />
    </Router>
  );
};

export default App;
