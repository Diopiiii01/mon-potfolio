interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  technologies: string[];
}

const ProjectCard = ({ title, description, image, link, technologies }: ProjectCardProps) => {
  return (
    <div className="bg-card text-card-foreground rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span key={index} className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm">
              {tech}
            </span>
          ))}
        </div>
        <a href={link} className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/80 transition-colors">
          Voir le projet
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;