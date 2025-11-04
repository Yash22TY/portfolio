// components/Card.jsx
import Image from 'next/image';

const Card = ({ imageSrc, name, type }) => {
  // Use a placeholder image if needed, or ensure images exist in the /public folder
  const placeholderImage = '/temp.jpg';
  const imagePath = imageSrc || placeholderImage;
  const altText = `${type} - ${name}`;

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Image on top */}
      <div className="relative w-full h-40">
        {/* // components/Card.jsx */}
        <div className="relative w-full h-40"> {/* Outer container must have relative positioning and height */}
          <Image
            src={imagePath}
            alt={altText}
            fill={true} 
            className="object-cover card-image"
          />
        </div>
      </div>

      {/* Name under the image */}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
      </div>
    </div>
  );
};

export default Card;