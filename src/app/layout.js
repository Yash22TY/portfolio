// src/app/layout.js

import './globals.css'; // Import global styles (like Tailwind)

// Define any metadata for SEO
export const metadata = {
  title: 'Your Name | Developer Portfolio',
  description: 'A portfolio showcasing my projects and skills built with Next.js.',
};

export default function RootLayout({ children }) {
  return (
    // 1. You MUST include the <html> tag
    <html lang="en"> 
      {/* 2. You MUST include the <body> tag */}
      <body>
        {/* 3. The {children} prop renders your page.js content */}
        {children} 
      </body>
    </html>
  );
}