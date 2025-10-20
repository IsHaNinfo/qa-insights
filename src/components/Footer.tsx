// components/Footer.tsx
import { Linkedin, Twitter, Github } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-solid border-gray-200 dark:border-gray-700 px-4 md:px-10 py-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-w-6xl mx-auto">
        <p className="text-sm text-gray-600 dark:text-gray-400">© 2025 QA Insights. All rights reserved.</p>
        {/*<div className="flex items-center gap-4">
          <a className="text-gray-500 hover:text-primary dark:hover:text-primary" href="#" aria-label="LinkedIn">
            <Linkedin className="h-6 w-6 fill-current" />
          </a>
          <a className="text-gray-500 hover:text-primary dark:hover:text-primary" href="#" aria-label="Twitter/X">
            <Twitter className="h-6 w-6 fill-current" />
          </a>
          <a className="text-gray-500 hover:text-primary dark:hover:text-primary" href="#" aria-label="GitHub">
            <Github className="h-6 w-6 fill-current" />
          </a>
        </div>*/}
      </div>
    </footer>
  );
};