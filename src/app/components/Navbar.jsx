// components/Navbar.jsx
import Link from 'next/link';

const navItems = [
  { name: 'About me', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 sticky top-0 z-50 shadow-md">
      <ul className="flex justify-center space-x-8">
        {navItems.map((item) => (
          <li key={item.name}>
            {/* Using <a> for simple section navigation (anchor links) */}
            <a 
              href={item.href} 
              className="text-white hover:text-blue-400 transition-colors duration-200 text-lg font-medium"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;