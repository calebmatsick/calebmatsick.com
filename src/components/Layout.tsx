import { A } from "@solidjs/router";
import Nav from "./Nav";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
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
  );
}
