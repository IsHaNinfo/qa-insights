// components/HeroSection.tsx
import Image from 'next/image';

export const HeroSection = () => {
  return (
    <div className="p-0 sm:p-4">
      <div 
        className="relative flex min-h-[400px] md:min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-start justify-center text-center px-4 py-10 md:px-10 overflow-hidden" 
      >
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0" style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC7rgYY0nE8WTwDpKo9C_oGCXaJckDxC9ddOhfqY_5XF_CEDLf4rslp1lZ0MwDzb0sm1QwVW_zi23VUhk24sc0gaLNbqFsg3o3DLu4-Z2Pi7zlfuRl_ztNbTAXhyT9zgSXXSAz6JNJZXOpuU4_lFJYkwyuAtyGoK8mi8RAea_SMUcbShPA1064xSsMn01pmvrgQjJUc9-GhT0OjiU-qcBFUptu_EI90IQ-8OtYIHypB0vuJxGFdwVBrOsP-gF13oPD1cv9OxacX2ww")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} aria-hidden="true" />
        
        {/* Content */}
        <div className="flex flex-col gap-4 max-w-3xl mx-auto z-10">
          <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tighter">
            Stay Ahead in Quality Assurance
          </h1>
          <h2 className="text-gray-200 text-base md:text-lg font-normal leading-normal">
            Explore trends, methods, and innovations shaping the future of software testing.
          </h2>
        </div>
      </div>
    </div>
  );
};