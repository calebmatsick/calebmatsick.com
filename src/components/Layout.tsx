import { A } from "@solidjs/router";
import Nav from "./Nav";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div class="bg-gradient-to-t z-10 from-forest/90 to-transparent">
    <div  class="fixed inset-0 bg-fixed bg-top bg-no-repeat opacity-50 z-0"
          style={{
            "background-image": "url('https://images.unsplash.com/photo-1506368387824-6cf9848c1638?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
            "background-size": "cover",
            "background-position": "center",
          }}/>
      <div class="relative">
        <Nav />
       <main class="flex pt-20">
          {children}
        </main>
        <Footer />
      </div>
      </div>
  );
}
