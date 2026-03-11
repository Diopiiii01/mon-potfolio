import { useState, useEffect } from 'react';

const About = () => {
  const [years, setYears] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setYears(prev => prev < 5 ? prev + 1 : 5);
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">À propos de moi</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img src="/placeholder-avatar.jpg" alt="Profile" className="w-full h-64 object-cover rounded-lg" />
        </div>
        <div>
          <p className="text-lg mb-4">
            Je suis un développeur web passionné avec {years} ans d'expérience dans la création d'applications modernes et innovantes.
          </p>
          <h2 className="text-2xl font-semibold mb-4">Mes Compétences</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>React & TypeScript</li>
            <li>Node.js & Express</li>
            <li>Tailwind CSS</li>
            <li>Git & GitHub</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;