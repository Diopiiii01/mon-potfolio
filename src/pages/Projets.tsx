import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'Projet 1',
    description: 'Description du projet 1.',
    image: '/placeholder-project1.jpg',
    link: 'https://github.com/project1',
    technologies: ['React', 'TypeScript', 'Tailwind']
  },
  {
    title: 'Projet 2',
    description: 'Description du projet 2.',
    image: '/placeholder-project2.jpg',
    link: 'https://github.com/project2',
    technologies: ['Node.js', 'Express', 'MongoDB']
  },
  // Add more projects
];

const Projets = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">Mes Projets</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
            link={project.link}
            technologies={project.technologies}
          />
        ))}
      </div>
    </div>
  );
};

export default Projets;