// components/Education.jsx
const educationData = [
  {
    degree: 'Bachelor of Technology in IT',
    institution: 'PVPIT,Budhgaon',
    years: '2022 - 2026'
  },
  {
    degree:'HSC',
    institution: 'PNVK,Kavalapur',
    years: '2022'
  },
  {
    degree: 'SSC',
    institution: 'PNVK,Kavalapur',
    years: '2020'
  },
];

const Education = () => {
  return (
    <section id="education" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Title with HR tags */}
        <hr className="w-1/2 mx-auto border-t-2 border-gray-300 mb-4" />
        <h2 className="text-4xl font-bold text-center text-gray-800">Education</h2>
        <hr className="w-1/2 mx-auto border-t-2 border-gray-300 mt-4 mb-10" />
        
        {/* Education Details */}
        <div className="space-y-8">
          {educationData.map((item, index) => (
            <div key={index} className="p-6 border-l-4 border-blue-500 shadow-md hover:shadow-lg transition-shadow duration-300 bg-gray-50 rounded-lg">
              <h3 className="text-2xl font-semibold text-blue-600">{item.degree}</h3>
              <p className="text-lg font-medium text-gray-700 mt-1">{item.institution} | {item.years}</p>
              <p className="text-gray-500 mt-2">{item.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;