import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Page non trouvée</p>
        <Link to="/" className="bg-primary text-primary-foreground px-6 py-3 rounded hover:bg-primary/80 transition-colors">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
};

export default NotFound;