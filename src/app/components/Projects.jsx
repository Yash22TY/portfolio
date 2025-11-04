// components/Projects.jsx
import Card from './Card';

const projectData = [
  { name: 'Aptitude Test webpage', imageSrc: '/temp.jpg', type: 'Project' },
  { name: '', imageSrc: '/temp.jpg', type: 'Project' },
  { name: '', imageSrc: '/temp.jpg', type: 'Project' },
  // Add more projects here...
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Projects</h2>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            <Card 
              key={index} 
              imageSrc={project.imageSrc} 
              name={project.name} 
              type={project.type} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;