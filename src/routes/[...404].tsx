import { A } from "@solidjs/router";
import { Title } from "@solidjs/meta";

const NotFound = () => {
  return (
    <main class="text-center mx-auto text-beige-700 p-4">
      <Title>404 - Page Not Found</Title>
      <h1 class="max-6-xs text-6xl text-beige-700 font-thin uppercase my-16">404 - Page Not Found</h1>
      <p class="mt-8">
        Sorry, the page you are looking for does not exist.
      </p>
      <p class="my-4">
        <A href="/" class="text-beige-600 hover:underline">
          Home
        </A>
        {" - "}
        <A href="/about" class="text-beige-600 hover:underline">
          About Page
        </A>
      </p>
    </main>
  );
};

export default NotFound;
