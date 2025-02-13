import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import { render } from "solid-js/web";
import { MetaProvider } from "@solidjs/meta";
import "./app.css";
import Footer from "~/components/Footer";
import Nav from "~/components/Nav";

const Layout = (props) => {
  return (
    <MetaProvider>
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

export default function App() {
  return (
    <Router root={Layout}>
      <FileRoutes />
    </Router>
  );
}
