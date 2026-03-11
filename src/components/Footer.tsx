const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; 2026 Mon Portfolio. Tous droits réservés.</p>
        <div className="mt-4 flex justify-center space-x-4">
          <a href="https://github.com" className="hover:text-accent transition-colors">GitHub</a>
          <a href="https://linkedin.com" className="hover:text-accent transition-colors">LinkedIn</a>
          <a href="mailto:Diopiiii01@gmail.com" className="hover:text-accent transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;