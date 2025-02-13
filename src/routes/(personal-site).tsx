import Nav from "~/components/Nav";
import Footer from "~/components/Footer";

export default function Layout(props) {
  return (
    <div class="relative z-30">
      <div class="flex flex-col min-h-screen">
      <header>
        <Nav />
      </header>
        <main class="flex flex-grow pt-20 justify-center">
          <div class="w-3/4 max-w-screen-lg">
            {props.children}
          </div>
        </main>
      <footer>
        <Footer />
      </footer>
      </div>
    </div>
  );
}
