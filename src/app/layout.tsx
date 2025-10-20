import './globals.css'; // Your global styles/Tailwind directives
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'QA Insights - Stay Ahead in Quality Assurance',
  description: 'Explore trends, methods, and innovations shaping the future of software testing.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" >
      <body className={`bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200 ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}