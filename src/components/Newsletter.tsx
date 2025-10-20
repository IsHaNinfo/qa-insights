// components/Newsletter.tsx
export const Newsletter = () => {
  return (
    <section className="py-12 px-4">
      <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">Subscribe to our Newsletter</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Get the latest insights on QA and software testing directly to your inbox.</p>
        <form className="mt-6 max-w-md mx-auto flex flex-col sm:flex-row gap-3">
          <input 
            className="form-input flex-1 rounded-lg w-56 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:border-primary focus:ring-primary text-sm" 
            placeholder="Enter your email" 
            type="email" 
            required
          />
          <button 
            type="submit"
            className="flex-shrink-0 cursor-pointer rounded-lg h-12 px-6 bg-primary text-white text-base font-bold hover:bg-primary/90 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};