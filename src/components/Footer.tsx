const Footer = () => {
  return (
    <footer class="p-4 z-20 group/nav 
                backdrop-blur-sm hover:backdrop-blur-md transition-all duration-300">
      <p class="text-center text-beige/80 text-sm mt-6">
        &copy; {new Date().getFullYear()} Caleb Matsick. All rights reserved.<br />
      </p>
    </footer>
  );
};

export default Footer;
