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
        <div class="fixed inset-0 bg-fixed bg-top bg-no-repeat opacity-50"
          style={{
            "background-image": "url('https://images.unsplash.com/photo-1506368387824-6cf9848c1638')",
            "background-size": "cover",
            "background-position": "center",
          }}
        />
        <div class="fixed inset-0 bg-fixed bg-top bg-gradient-to-t from-forest/90 to-transparent" />

        <div class="flex flex-col min-h-screen">
          <header>
            <Nav />
          </header>
            <main class="flex min-h-screen pt-20 justify-center z-30">
              <div class="w-3/4 max-w-screen-lg">
                <Suspense> 
                  {props.children}
                </Suspense>
              </div>
            </main>
          <footer>
            <Footer />
          </footer>
        </div>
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
