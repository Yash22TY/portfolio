// components/Certificates.jsx
import Card from './Card';

const certificateData = [
  { name: 'Next.js Advanced Course', imageSrc: '/temp.jpg', type: 'Certificate' },
  { name: 'AWS Certified Developer', imageSrc: '/temp.jpg', type: 'Certificate' },
  { name: 'Data Structures & Algorithms', imageSrc: '/temp.jpg', type: 'Certificate' },
  // Add more certificates here...
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Certificates</h2>
        
        {/* Certificates Grid (reusing the same Card component) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificateData.map((cert, index) => (
            <Card 
              key={index} 
              imageSrc={cert.imageSrc} 
              name={cert.name} 
              type={cert.type}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;