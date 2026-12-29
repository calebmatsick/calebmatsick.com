import type { ParentComponent } from "solid-js";
import Nav from "~/components/Nav";
import Footer from "~/components/Footer";

const Layout: ParentComponent = (props) => {
  return (
    <div class="relative z-30 min-h-screen flex flex-col">
      <Nav />
      <main class="flex-grow w-full max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8">
        {props.children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
