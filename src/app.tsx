import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense, Component } from "solid-js";
import { render } from "solid-js/web";
import { MetaProvider, Link } from "@solidjs/meta";
import "./app.css";
import Footer from "~/components/Footer";
import Nav from "~/components/Nav";

const emojiSvg: Component = (emoji) => {
  return (
    `data:image/svg+xml;utf8,` +
    `<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${emoji}</text></svg>`
  );
};

const Layout: Component = (props) => {
  return (
    <MetaProvider>
      <Link rel="icon" href={emojiSvg("🦬")} />
      <div class="fixed inset-0 bg-fixed bg-top bg-no-repeat opacity-50 z-0"
        style={{
          "background-image": "url('https://images.unsplash.com/photo-1506368387824-6cf9848c1638')",
          "background-size": "cover",
          "background-position": "center",
        }}
      />
      <div class="fixed inset-0 bg-fixed bg-top bg-gradient-to-t from-forest/90 to-transparent z-10" />
      <Suspense>
        {props.children}
      </Suspense>
    </MetaProvider>
  );
};

const App: Component = () => {
  return (
    <Router root={Layout}>
      <FileRoutes />
    </Router>
  );
};

export default App;
