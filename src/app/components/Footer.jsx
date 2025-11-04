// components/Footer.jsx
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
// NOTE: Remember to install react-icons: npm install react-icons

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-white py-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 className="text-3xl font-bold mb-4">Let's Connect!</h3>
        <p className="text-gray-400 mb-6">I am currently open to new opportunities.</p>
        
        <div className="flex justify-center space-x-8 mb-8">
          
          {/* Email Link */}
          <a href="mailto:nalawadey625@gmail.com" className="flex items-center space-x-2 text-blue-400 hover:text-blue-200 transition-colors duration-200">
            <FaEnvelope size={24} /> <span>Email to me</span>
          </a>
          
          {/* GitHub Link */}
          <a href="https://github.com/Yash22TY" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-blue-400 hover:text-blue-200 transition-colors duration-200">
            <FaGithub size={24} /> <span>GitHub</span>
          </a>
          
          {/* LinkedIn Link */}
          <a href="https://www.linkedin.com/in/yash-nalawade-248364265/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-blue-400 hover:text-blue-200 transition-colors duration-200">
            <FaLinkedin size={24} /> <span>LinkedIn</span>
          </a>
          
        </div>
        
        <div className="pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-500">
                &copy; {new Date().getFullYear()} Yash Nalawade. Built with Next.js and Tailwind CSS.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;