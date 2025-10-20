// components/CategoryLink.tsx
interface CategoryLinkProps {
  title: string;
}

export const CategoryLink: React.FC<CategoryLinkProps> = ({ title }) => {
  return (
    <a 
      className="block p-6 text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors duration-200" 
      href={`#${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
    </a>
  );
};