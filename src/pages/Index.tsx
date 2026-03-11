import { useEffect, useState } from 'react';
import photo from '../assets/photo.jpg';

const Index = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary">
      <div className={`text-center transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}>
        <img src={photo} alt="Profil" className="w-32 h-32 rounded-full mx-auto mb-4" />
        <h1 className="text-5xl font-bold text-foreground mb-4">Diopiiii01</h1>
        <p className="text-xl text-muted-foreground mb-8">Développeur Web Passionné</p>
        <div className="flex justify-center space-x-4">
          <a href="/about" className="bg-primary text-primary-foreground px-6 py-3 rounded hover:bg-primary/80 transition-colors">À propos</a>
          <a href="/projects" className="bg-secondary text-secondary-foreground px-6 py-3 rounded hover:bg-secondary/80 transition-colors">Mes Projets</a>
        </div>
      </div>
    </div>
  );
};

export default Index;