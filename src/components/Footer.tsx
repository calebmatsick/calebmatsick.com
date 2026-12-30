const Footer = () => {
  return (
    <footer class="w-full max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12 border-t border-beige/15">
      <p class="text-center text-sm text-beige/70">
        &copy; {new Date().getFullYear()} Caleb Matsick. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
