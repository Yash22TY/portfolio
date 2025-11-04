// components/Hero.jsx
import Image from 'next/image';

const Hero = () => {
  return (
    <section
      id="about"
      className="flex flex-col md:flex-row items-center justify-center p-12 bg-gray-50 min-h-screen-75"
    >
      {/* Profile Picture (Left Side) */}
      <div className="flex-shrink-0 mb-8 md:mb-0 md:mr-12">
        <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl">
          <Image
            src="/temp.jpg"
            alt="Your Profile Picture"
            width={256}
            height={256}
            // No more objectFit or layout props!
            // Instead, use Tailwind CSS class for object-fit
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Intro Text (Right Side) */}
      <div className="max-w-xl text-center md:text-left">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          Hi, I'm <span className="text-blue-600">Yash</span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          I am a passionate software developer specializing in building modern, responsive, and high-performance web applications.
        </p>
      </div>
    </section>
  );
};

export default Hero;