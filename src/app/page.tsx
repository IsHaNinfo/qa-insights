// app/page.tsx
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedPost } from '@/components/FeaturedPost';
import { CategoryLink } from '@/components/CategoryLink';
import { Newsletter } from '@/components/Newsletter';
import { Footer } from '@/components/Footer';

const featuredPosts = [
  {
    title: "The Rise of AI in Automated Testing",
    description: "An overview of how artificial intelligence is revolutionizing the testing landscape.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxSR31eTl3n5V0DVzyiijr3uh-2hI5OhgVjUNNCzEZUlcOLxL7odHJlVJafRKPAOlxubCC9JGAH5I0MYpUe0gWyzNX9n0rAq5un7sJXogLkWj0nLAy6R11jeGqdDU_BnNKxeQqpBOSZmPozVjP0mxnUp-VLL9X7UsUn5AC2m-GQnVfz_KbeqbzSP38dbwxu-lhEHgQyTahQAQosqNzsKFR6LTc4hIydb4ios7zFUVM6rf7IEBxWmCAslLfSndw539oAfCbUVS3EG8",
    alt: "A robot arm interacting with a digital interface, symbolizing AI in testing",
    link: "https://www.getxray.app/blog/the-impact-of-ai-on-test-automation-frameworks",
  },
  {
    title: "A Deep Dive into Performance Testing",
    description: "Learn the fundamentals and advanced techniques for ensuring your application's performance.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCXAEbDeUSYKDPxpEhyAsgPyIL6N8mSS_hwPpK1iC0_7pUkqDGK9fGbGLJOyqzCRO8tRFxapiHy3pTrYqnGPkC_FRmRHe81iT2qSPBY98a4DxmV2QYiyCX0tfkJquVbc1oYOBn9Bm93cy-mo8MPJP2V2NEJlLw2GyZdNELrN1QDlCPsO6j6v70LziHNf6hCzD2ny4wsLwG5wx87l6y2JTGWHJh21KOG2b_CBn1VoPeADBGSPbzRx7VTEWm48dpGRHYFSXAHXlgjLA",
    alt: "A dashboard showing performance metrics and charts",
    link:"https://www.apmdigest.com/crucial-metrics-and-methods-deep-dive-performance-testing"
  },
  {
    title: "Mastering Manual Testing in an Agile World",
    description: "Discover best practices for effective manual testing in fast-paced development cycles.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkeRb6MhZg84kOHhXKo-GQ0jA8jWoNUWpCsaaQbNZc6_2YTM2L1AV3S8nxze2Gf_NSnAT0nLjTxOQSqp4nlfYD_JqoSBCXtzUHUMd0G1F3H_mrGN5-ZKsb3EnNJw8L3SO8gcMuosCmexZmpSDeLbz2cJv-xGwenuogl1RNCRK3TY25-LbvWyNhIvLxpa76F4ur_EXCOc0HgCskpYCNl2-lrRvk6IkwrCmyAEixPtxT7hVyh2ulY24Vujj9nRiEf1jqmf6YiqBcxWU",
    alt: "People collaborating around a whiteboard with sticky notes, representing agile methodology",
    link:"https://www.globalapptesting.com/the-ultimate-guide-to-agile-testing"
  },
];
const categories = [
  "Automation Testing",
  "Manual Testing",
  "Performance Testing",
  "AI in QA",
  "QA Tools",
];

export default function Home() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col w-full max-w-8xl">
            <Header />
            <main className="flex-1 px-4 md:px-10 py-8">
              <div className="@container">
                <HeroSection />
                
                {/* Featured Blog Posts Section */}
                <section className="py-12">
                  <h2 className="text-2xl md:text-3xl font-bold leading-tight tracking-tight px-4 pb-6">Featured Blog Posts</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                    {featuredPosts.map((post, index) => (
                      <FeaturedPost key={index} {...post} />
                    ))}
                  </div>
                </section>
                
                {/* Categories Section */}
                <section className="py-12">
                  <h2 className="text-2xl md:text-3xl font-bold leading-tight tracking-tight px-4 pb-6">Categories</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-4">
                    {categories.map((category, index) => (
                      <CategoryLink key={index} title={category} />
                    ))}
                  </div>
                </section>
                
              </div>
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}