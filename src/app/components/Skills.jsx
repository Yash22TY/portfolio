// components/Skills.jsx
const passiveSkills = ["Teamwork", "Problem-Solving", "Adaptability", "Time Management"];
const technicalSkills = ["JavaScript", "React/Next.js", "CSS", "Node.js/Express", "SQL", "Git/GitHub"];

const Skills = () => {
  return (
    <section id="skills" className="py-16 bg-gray-100">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Skills</h2>
      <div className="flex justify-center">
        
        {/* Skills Container: two columns side-by-side */}
        <div className="flex flex-col md:flex-row max-w-5xl w-full gap-8 px-4">
          
          {/* Passive Skills Section */}
          <div className="skill-group w-full md:w-1/2 p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-blue-600 mb-4 text-center">Passive Skills</h3>
            <ul className="space-y-2 list-none p-0 text-center">
              {passiveSkills.map((skill, index) => (
                <li key={index} className="text-gray-700 p-2 border-b border-gray-200 last:border-b-0">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Technical Skills Section */}
          <div className="skill-group w-full md:w-1/2 p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-blue-600 mb-4 text-center">Technical Skills</h3>
            <ul className="space-y-2 list-none p-0 text-center">
              {technicalSkills.map((skill, index) => (
                <li key={index} className="text-gray-700 p-2 border-b border-gray-200 last:border-b-0">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Skills;