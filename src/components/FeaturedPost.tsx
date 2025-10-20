// components/FeaturedPost.tsx
import Image from 'next/image';

interface FeaturedPostProps {
  title: string;
  description: string;
  imageUrl: string;
  alt: string;
  link: string;
}

export const FeaturedPost: React.FC<FeaturedPostProps> = ({ title, description, imageUrl, alt,link }) => {
  return (
    <div className="flex flex-col gap-4 rounded-xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 transition-shadow hover:shadow-xl hover:scale-[1.02] duration-300">
      <div 
        className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
        style={{ backgroundImage: `url("${imageUrl}")` }}
        aria-label={alt}
      >
        {/* You might use Next.js <Image> here for real-world optimization */}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold leading-normal text-gray-900 dark:text-white">{title}</h3>
        <p className="text-sm font-normal leading-normal text-gray-600 dark:text-gray-400 mt-2 flex-grow">{description}</p>
        <a className="text-primary text-sm font-semibold leading-normal mt-4 hover:underline" href={link}>Read More →</a>
      </div>
    </div>
  );
};